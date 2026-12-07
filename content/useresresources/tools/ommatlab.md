---
title: "OpenModelica Matlab Interface (OMMatlab)"
---

**OMMatlab** is the MATLAB interface to OpenModelica.
It starts an OMC session, talks to it over ZeroMQ with the jeromq Java library, and sends it scripting commands with `sendExpression`.
The `ModelicaSystem` methods load, build and simulate a model, change its parameters, inputs and simulation options, read the results, and linearize it.

If several OpenModelica versions are installed, `OMMatlab('', '1.27')` selects one of them.

## Installation

OMMatlab is not part of the OpenModelica installation.
Clone the repository, add it to the MATLAB path, and add the jeromq JAR file to the Java class path, as the README describes.

- [OMMatlab on GitHub](https://github.com/OpenModelica/OMMatlab)

## Documentation

- [OMMatlab in the OpenModelica User's Guide](https://openmodelica.org/doc/OpenModelicaUsersGuide/latest/ommatlab.html)
