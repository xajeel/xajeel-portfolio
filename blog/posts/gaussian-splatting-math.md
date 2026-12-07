---
title: "3D Gaussian Splatting, from the equations up"
description: "How a cloud of anisotropic Gaussians becomes a real-time, photoreal 3D scene: covariance, projection, alpha compositing and the loss that ties it together."
date: 2026-12-07
tags: [3D vision, Gaussian Splatting, math]
---

Neural radiance fields showed that a scene can be learned from photos alone. They were also slow: every pixel needs hundreds of network evaluations along a ray. **3D Gaussian Splatting** keeps the photorealism and drops the network. The scene becomes a set of millions of small, coloured, semi-transparent 3D Gaussians that are *rasterised*, not ray-marched, so it renders in real time.

This post walks through the maths that makes that work.

## A scene made of Gaussians

Each primitive is a 3D Gaussian with mean $\mu \in \mathbb{R}^3$ and covariance $\Sigma \in \mathbb{R}^{3\times 3}$:

$$
G(\mathbf{x}) = \exp\!\left(-\tfrac{1}{2}\,(\mathbf{x}-\mu)^\top \Sigma^{-1} (\mathbf{x}-\mu)\right)
$$

On top of its shape, every Gaussian carries an opacity $\alpha \in [0, 1]$ and a view-dependent colour stored as spherical-harmonic coefficients.

### Keeping the covariance valid

A covariance matrix must be symmetric positive semi-definite. If we optimised the nine entries of $\Sigma$ directly, gradient descent would quickly break that. Instead, $\Sigma$ is factored into a rotation $R$ and a scale $S$:

$$
\Sigma = R\,S\,S^\top R^\top, \qquad S = \operatorname{diag}(s_x, s_y, s_z)
$$

$R$ comes from a unit quaternion $q$ and $S$ from a 3-vector $s$. Any $q$ and $s$ produce a valid ellipsoid, so the optimiser can move them freely.

```python title="covariance.py"
import torch

def build_covariance(q: torch.Tensor, log_s: torch.Tensor) -> torch.Tensor:
    """q: (N, 4) quaternions, log_s: (N, 3) log-scales -> (N, 3, 3) covariances."""
    q = torch.nn.functional.normalize(q, dim=-1)
    w, x, y, z = q.unbind(-1)
    R = torch.stack([
        1 - 2 * (y * y + z * z), 2 * (x * y - w * z),     2 * (x * z + w * y),
        2 * (x * y + w * z),     1 - 2 * (x * x + z * z), 2 * (y * z - w * x),
        2 * (x * z - w * y),     2 * (y * z + w * x),     1 - 2 * (x * x + y * y),
    ], dim=-1).view(-1, 3, 3)
    M = R @ torch.diag_embed(log_s.exp())   # R S
    return M @ M.transpose(1, 2)            # R S Sᵀ Rᵀ
```

Storing the scale as $\log s$ keeps it positive without any constraints.

## From 3D ellipsoids to 2D splats

To draw a Gaussian, we project it into the image. The mean projects like any point. The covariance needs the *local affine approximation* of the perspective projection. With $W$ the world-to-camera transform and $J$ the Jacobian of the projection evaluated at the Gaussian's centre:

$$
\Sigma' = J\,W\,\Sigma\,W^\top J^\top
$$

Dropping the third row and column of $\Sigma'$ gives a $2\times2$ covariance: an ellipse on the screen, the **splat**.

## Rendering is alpha compositing

For a pixel $\mathbf{p}$, the splats that overlap it are sorted front to back. Each contributes its colour $c_i$, weighted by its effective opacity

$$
\alpha_i' = \alpha_i \exp\!\left(-\tfrac{1}{2}(\mathbf{p}-\mu_i')^\top \Sigma_i'^{-1} (\mathbf{p}-\mu_i')\right)
$$

and by how much light is still left after the splats in front of it:

$$
C(\mathbf{p}) = \sum_{i=1}^{N} c_i\, \alpha_i' \prod_{j=1}^{i-1} \left(1 - \alpha_j'\right)
$$

This is the same image-formation model NeRF uses along a ray. The difference is that here it runs over a short, sorted list of splats per screen tile, which a GPU rasteriser handles very efficiently. Every operation is differentiable, so the gradient of a pixel error flows back to every $\mu$, $q$, $s$, $\alpha$ and colour coefficient.

## The training objective

Starting from a sparse structure-from-motion point cloud, the parameters are fitted to the training photos with a mix of an $\mathcal{L}_1$ term and a structural-similarity term:

$$
\mathcal{L} = (1-\lambda)\,\mathcal{L}_1 + \lambda\,\mathcal{L}_{\text{D-SSIM}}, \qquad \lambda = 0.2
$$

| Term | What it rewards |
| --- | --- |
| $\mathcal{L}_1$ | Per-pixel colour accuracy |
| $\mathcal{L}_{\text{D-SSIM}}$ | Local structure: edges, texture, contrast |

## Growing and pruning the cloud

A fixed set of Gaussians can't represent detail that wasn't in the initial point cloud, so the optimiser periodically edits the set itself. This is *adaptive density control*:

- **Clone** small Gaussians in under-reconstructed regions, where the view-space positional gradient is large.
- **Split** large Gaussians in over-reconstructed regions into two smaller ones, with the scale divided by a factor $\phi = 1.6$.
- **Prune** Gaussians whose opacity $\alpha$ falls below a small threshold.

Over training, the cloud concentrates where the scene has detail and thins out in empty space.

## Why this matters in practice

In a product pipeline, the payoff is that reconstruction quality and rendering speed stop being a trade-off: the same representation that trains well also draws at interactive frame rates. Most of the engineering work then moves to the edges of the pipeline: getting clean, well-posed input photos, choosing good camera poses, and segmenting the object of interest so its Gaussians don't mix with the background.

---

*Reference: Kerbl, Kopanas, Leimkühler and Drettakis, "3D Gaussian Splatting for Real-Time Radiance Field Rendering", ACM Transactions on Graphics (SIGGRAPH), 2023.*
