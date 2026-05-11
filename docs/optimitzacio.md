# Optimització

## Components amb OnPush

S'ha aplicat ChangeDetectionStrategy.OnPush als components:

- CatalegPage
- Detall

Això redueix comprovacions innecessàries i millora el rendiment.

## Virtualització amb Angular CDK

S'ha utilitzat:

- CdkVirtualScrollViewport
- *cdkVirtualFor

Configuració:

- itemSize: 50
- elements totals: 50