# TunerMac — Landing

Landing oficial de TunerMac (tunermac.com). Una sola página estática, sin build, sin dependencias.

## Deploy
- **Producción**: Coolify en Contabo, app `tunermac-landing` (nginx estático)
- **Dominio**: tunermac.com + www → A/CNAME 31.220.85.215 (OVH DNS)
- **SSL**: automático vía proxy de Coolify (Let's Encrypt)

## Landing ES/EN
- Español: `index.html`. Inglés: `en/index.html`.
- Estilos e ilustraciones compartidos: `assets/`. Sin dependencias ni build.
- Los enlaces de descarga y compra no se muestran mientras no estén listas la demo y la entrega de licencias. Este cambio no modifica Stripe ni sus enlaces de pago.
- Para reabrir la compra: verificar el DMG publicado y una compra de prueba que entregue la licencia y permita activarla; entonces reactivar los botones en ambos idiomas.

## Previsualización local
Desde la raíz: `python3 -m http.server 8000`; abre `http://localhost:8000/` y `http://localhost:8000/en/`.
