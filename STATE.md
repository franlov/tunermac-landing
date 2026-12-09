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
- [ ] Checkout LS: sustituir COMPRAR_LS_URL en index.html (producto 19€ early-bird)
- [ ] /TunerMac-demo.dmg — subir DMG demo
- [ ] Vídeo 60s — quitar placeholder section #demo
- [ ] eula.html + privacidad.html (enlazados en footer, no existen aún)
- [ ] Review de León del HTML vs doc 06

## Convenciones
- Todo en index.html, sin build. Cambios: editar → commit → push → en VPS
  `cd /opt/tunermac-landing && git pull` (nginx sirve el volumen al instante).
