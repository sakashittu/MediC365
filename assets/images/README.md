# MediC365 images

This folder is currently empty in the supplied project.

The current `index.html` references its nine editorial/solution images from Unsplash over HTTPS.
Those images are therefore remote dependencies, not files stored in this folder. If you want the
site to work without an internet connection or third-party image hosting, download approved image
files into this folder and update the corresponding `<img src>` and video `poster` paths in
`index.html`.

No local font or icon files were supplied. The page currently loads DM Sans, Manrope, Bootstrap,
and Bootstrap Icons from their respective CDNs.
