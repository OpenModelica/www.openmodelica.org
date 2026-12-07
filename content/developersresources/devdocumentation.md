---
title: "Developer Documentation"
aliases: ["/developersresources/courses"]
---

OpenModelica is developed on [GitHub](https://github.com/OpenModelica/OpenModelica).
Ask questions in [GitHub Discussions](https://github.com/OpenModelica/OpenModelica/discussions), and report bugs in the [issue tracker]({{< param "bugreporting" >}}).
See [Source Code](/developersresources/sourcecode/) for how to get the sources and how releases are made.

## Building and contributing

- [CONTRIBUTING.md](https://github.com/OpenModelica/OpenModelica/blob/master/CONTRIBUTING.md): how to work with the repository and its submodules, and how to make a pull request.
- Build instructions for [Linux](https://github.com/OpenModelica/OpenModelica/blob/master/OMCompiler/README.Linux.md), [Windows](https://github.com/OpenModelica/OpenModelica/blob/master/OMCompiler/README.Windows.md) and [macOS](https://github.com/OpenModelica/OpenModelica/blob/master/OMCompiler/README-macOS.md), and the [CMake options](https://github.com/OpenModelica/OpenModelica/blob/master/README.cmake.md).
- [The testsuite](https://github.com/OpenModelica/OpenModelica/blob/master/testsuite/README.md): how to run the regression tests.
- [AGENTS.md](https://github.com/OpenModelica/OpenModelica/blob/master/AGENTS.md): instructions for AI coding agents.

## The compiler

The OpenModelica compiler omc is written in MetaModelica, a language extension of Modelica.
The tool mmtorust transpiles it to Rust.

- [OpenModelica Rust target](https://github.com/OpenModelica/OpenModelica/blob/master/OMCompiler/Compiler/OpenModelica.rs/README.md) and [onboarding](https://github.com/OpenModelica/OpenModelica/blob/master/OMCompiler/Compiler/OpenModelica.rs/ONBOARDING.md): how omc is built from Rust, and where the MetaModelica modules are.
- [OpenModelica Template Programming](https://github.com/OpenModelica/OpenModelica/blob/master/doc/OpenModelicaTemplateProgramming.pdf): Susan, the template language of the code generators.

## Scripting and libraries

- [Scripting API](https://openmodelica.org/doc/OpenModelicaUsersGuide/latest/scripting_api.html): the functions that OMEdit and the scripts call.
- [Modelica library documentation](https://build.openmodelica.org/Documentation/): the libraries that OpenModelica ships and the libraries in its package index.
- [Library testing](https://libraries.openmodelica.org/branches/): the current status of the libraries with OpenModelica.
- [Porting Modelica libraries to OpenModelica](https://openmodelica.org/doc/OpenModelicaUsersGuide/latest/porting.html): how to make a library comply with the Modelica specification.
- [OMEdit translations](https://github.com/OpenModelica/OpenModelica/tree/master/OMEdit/OMEditLIB/Resources/nls): the menus and messages of OMEdit in other languages.

## Operating systems we support

These are the Linux operating systems that we build releases for, and that OpenModelica must continue to work on.
An operating system is removed from the list at the end of life date of its vendor.
It can be removed earlier if no organizational member of the OSMC needs it.

{{< linux-supported-systems >}}
