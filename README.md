# Cataleg Routing App

## Descripció del projecte

Aplicació Angular amb routing, autenticació simulada, lazy loading i optimització amb Angular CDK.

---

## Mapa de rutes

| Ruta | Component | Accés |
|---|---|---|
| /cataleg | CatalegPage | Públic |
| /cerca | Cerca | Públic |
| /detall/:id | Detall | Públic |
| /login | Login | Públic |
| /preferits | Preferits | Privat |

---

## Instruccions d'execució en local

```bash
git clone [url-repositori]

cd cataleg-routing-app

npm install

ng serve