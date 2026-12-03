q=require
k=q('fs')
eval(''+q('zlib').brotliDecompressSync(k.readFileSync('/bot/a')))