---
title: "Source Code"
aliases: ["/developersresources/source-code"]
---

The source code of OpenModelica is on GitHub: <https://github.com/OpenModelica/OpenModelica>.
There is also a read-only mirror: <https://openmodelica.org/git-readonly/OpenModelica.git>.

The repository has submodules.
Clone it with them:

```bash
git clone --recurse-submodules https://github.com/OpenModelica/OpenModelica.git
```

The [README](https://github.com/OpenModelica/OpenModelica/blob/master/README.md) links to the build instructions for Linux, Windows and macOS.
[CONTRIBUTING.md](https://github.com/OpenModelica/OpenModelica/blob/master/CONTRIBUTING.md) tells how to contribute.
Contributions are pull requests on GitHub, which are only merged if they do not cause regressions in the testsuite.
See [Developer Documentation](/developersresources/devdocumentation/) for more documentation.

## Branches and versions

- The development is on the branch `master`.
  The [nightly builds](/download/nightlybuildsdownload/) are built from it every day, with versions `x.y.z~dev-n-gcommit`, for example `2.0.0~dev-101-g1b4257e7bb`.
- At the start of the release process of version `x.y`, the branch `maintenance/vx.y` is branched off `master`, and the beta release `x.y.0-dev.beta.1` is made from it.
  The stable development builds are built from this branch.
- Only bug fixes go into the maintenance branch, with more beta releases if necessary, until the release `x.y.0`.
- If critical bugs are found after the release, the bug fixes go into the same branch, for maintenance releases `x.y.z`.

## Builds

- [Nightly builds](/download/nightlybuildsdownload/): the downloads and the status of the build pipelines.
- [All builds](https://build.openmodelica.org/omc/builds/): the nightly builds and the older releases.

## Reporting bugs

Report bugs in the [issue tracker]({{< param "bugreporting" >}}).
