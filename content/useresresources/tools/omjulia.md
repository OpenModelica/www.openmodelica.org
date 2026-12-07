---
title: "OpenModelica Julia Interface (OMJulia)"
---

**OMJulia** is the Julia interface to OpenModelica.
It starts or connects to an OMC session over ZeroMQ and sends it scripting commands with `sendExpression`.
The `ModelicaSystem` functions load, build and simulate a model, change its parameters, inputs and simulation options, and linearize it.
The results come back as Julia values.

If several OpenModelica versions are installed, `OMJulia.OMCSession(version="1.27")` selects one of them.

## Installation

OMJulia is a Julia package.
It needs an OpenModelica installation.

```julia
import Pkg; Pkg.add("OMJulia")
```

- [OMJulia.jl on GitHub](https://github.com/OpenModelica/OMJulia.jl)

## Documentation

- [OMJulia.jl documentation](https://openmodelica.github.io/OMJulia.jl/dev/)
- [OMJulia in the OpenModelica User's Guide](https://openmodelica.org/doc/OpenModelicaUsersGuide/latest/omjulia.html)
