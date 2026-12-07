---
title: "OpenModelica Octave Interface (OMOctave)"
---

**OMOctave** is the GNU Octave interface to OpenModelica.
It starts an OMC session, talks to it over ZeroMQ, and sends it scripting commands with `sendExpression`.
Like OMMatlab, it has `ModelicaSystem` methods that load, build and simulate a model, change its parameters, inputs and simulation options, read the results, and linearize it.

If several OpenModelica versions are installed, `OMOctave('', '1.27')` selects one of them.

## Installation

OMOctave is not part of the OpenModelica installation.
Install the Octave package `zeromq` with `pkg install -forge zeromq`, clone the repository, and add it and its two XML parser JAR files to the Octave path, as the README describes.

- [OMOctave on GitHub](https://github.com/OpenModelica/OMOctave)

## Documentation

- [OMOctave README](https://github.com/OpenModelica/OMOctave#readme)
