---
title: "OpenModelica Compiler (OMC)"
aliases: ["/free-and-open-source-software/open-modelica-compiler-omc"]
---

OMC translates Modelica models into simulation executables and Functional Mock-up Units (FMUs).
It instantiates and flattens the models, sorts and symbolically simplifies the equations, and generates C code that is linked with the numerical solvers of the simulation runtime.
Other targets are C++ and Rust runtimes, and FMUs for FMI 2.0 and 3.0.

OMC also interprets Modelica scripts.
Its scripting API loads, queries, changes, simulates and plots models.
OMEdit, OMShell, OMNotebook and the interfaces for Python, Julia, Matlab and Octave all use this API.
OMC runs from the command line, with `.mos` scripts, or as a server that clients connect to over TCP or ZeroMQ.

{{< svg-figure src="/images/omstructure.svg" class="wide" caption="Arrows denote data and control flow" >}}

## Documentation

- [OpenModelica User's Guide](https://openmodelica.org/doc/OpenModelicaUsersGuide/latest/)
- [Scripting API](https://openmodelica.org/doc/OpenModelicaUsersGuide/latest/scripting_api.html)
- [OpenModelica Compiler](https://openmodelica.org/doc/OpenModelicaUsersGuide/latest/compiler.html) in the User's Guide
