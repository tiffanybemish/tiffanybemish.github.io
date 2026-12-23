#!/bin/sh

# These are:
# - primary key
# - email primary key

sq cert export \
    --cert=6C2860C8A18B623484C337DC121B5C2D6AD77BA15F6F8E7BA02E829A9E6B1012 \
    --cert=E0D3E44EA65B371698FCAB77D3923DF9A4C7D282F438557DFFC17F7063EE430B \
    > assets/tiffany.asc
