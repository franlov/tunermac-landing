# STATE.md — tunermac-landing

## Estado (09-dic-2026)
- LIVE: https://tunermac.com + www — nginx estático en Contabo (contenedor tunermac-landing,
  red coolify, labels Traefik tmm-*, cert LE emitido ✓). Origen: repo main.
- Coolify: app API `lwacxx4j4cd7ffr2ader0qnk` (proyecto Tunermac) creada pero SIN build.
  Deploy solo posible desde panel (API self-hosted no soporta deploy).
  ⚠️ NO deployar la app sin coordinar: duplicaría routers con el contenedor manual.
  Secuencia migración: Deploy app → verificar → docker rm -f tunermac-landing.
- DNS: OVH. @ y www A → 31.220.85.215. MX/SPF intactos (Zimbra).
- Email: info@tunermac.com — Zimbra Starter aprovisionando (León la crea y pasa clave DM).

## Pendientes
- [ ] Checkout Stripe (LEÓN): Payment Links 19€/29€ — espera API key restringida de Fran; cablear COMPRAR_LS_URL (renombrar a COMPRAR_URL)
- [x] Legal ES/EN: eula.html + privacidad.html (09-dic, 200 verificado)
- [x] EN landing + hreflang recíproco
- [x] /TunerMac-demo.dmg — DMG universal 1.3.21 (151) publicado 18-dic (symlink + sha256, verificado público)
- [ ] Vídeo 60s — quitar placeholder section #demo
- [ ] FR/PT/PL cuando Fran dé luz; DE/IT el día del driver Si2168

## Convenciones
- Todo en index.html, sin build. Cambios: editar → commit → push → en VPS
  `cd /opt/tunermac-landing && git pull` (nginx sirve el volumen al instante).
