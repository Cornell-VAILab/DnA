<div align="center">

# <img src="assets/icon.webp" width="76" align="bottom" alt=""> Divide and Accelerate<br><small>Exploiting $`{\color{#235e9b}\textsf{Source}}\text{–}{\color{#aa3a3a}\textsf{Target}}`$ Asymmetry for Efficient Video Editing</small>

  <p>
    <a href="https://hao-pt.github.io/" target="_blank">Hao&nbsp;Phung</a><sup>1</sup> &emsp; <b>&middot;</b> &emsp;
    <a href="https://matanlevy.com/" target="_blank">Matan&nbsp;Levy</a><sup>1</sup> &emsp; <b>&middot;</b> &emsp;
    <a href="https://kfiraberman.github.io/" target="_blank">Kfir&nbsp;Aberman</a><sup>2</sup> &emsp; <b>&middot;</b> &emsp;
    <a href="https://www.cs.cornell.edu/~he93/" target="_blank">Hadar&nbsp;Averbuch-Elor</a><sup>1</sup>
  </p>
  <p>
    <sup>1</sup> <a href="https://www.cornell.edu/">Cornell University</a> &emsp;
    <sup>2</sup> <a href="https://decart.ai/">Decart</a>
  </p>
  <p><a href="https://arxiv.org/abs/2612.06310">Paper (arXiv)</a></p>
  <p><strong>Code and acceleration policies will be released upon acceptance.</strong></p>
</div>

<img src="assets/teaser.png" width="100%" alt="Source frames and outputs from naïve and role-aware acceleration for parrot insertion and Roman forum background replacement.">

**TLDR:** We uncover a consistent asymmetry in video editing models: $`\color{#235e9b}\textsf{source}`$ features are more redundant than $`\color{#aa3a3a}\textsf{target}`$ features across both denoising steps and neighboring frames. **We introduce a role-aware mechanism that exploits this asymmetry**, improving the quality–compute trade-off across video editors and up to 10× FLOPs acceleration.

```bibtex
@article{phung2026dna,
  title = {Divide and Accelerate: Exploiting Source-Target Asymmetry for Efficient Video Editing},
  author = {Hao Phung and Matan Levy and Kfir Aberman and Hadar Averbuch-Elor},
  journal = {arXiv preprint arXiv:2612.06310},
  year = {2026},
  url = {https://arxiv.org/abs/2612.06310}
}
```

**Please CITE** our paper and give us a :star: whenever this repository is used to help produce published results or incorporated into other software.
