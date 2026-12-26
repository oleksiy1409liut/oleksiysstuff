code parts i may have found or got from people to use in coding, these are examples:
research objectives:

```
  objectives: [
   copper,
   lead,
 {
  type: SectorComplete/OnSector/OnPlanet
  preset: groundZero
 }
]
craftEffect: smeltsmoke
```
coolant for turrets:

```
coolant: {
    type: ConsumeCoolant
    allowGas: false
    allowLiquid: true
    amount: 0.1
}
```
```
{
    type: DrawArcSmelt
    color: anuke makes this do nothing
}
```
raigun locuys like thing by skye:

```
shootType: {
  type: RailBulletType
  hitEffect: hitBulletColor
  damage: 22
  buildingDamageMultiplier: 0.5
  range: 125
  pierceEffect: hitBulletSmall
  endEffect: hitBulletSmall
  hitColor: 00ffffff
  pierce: true
  pierceCap: -1
  shootEffect: shootScepterSecondary
  pointEffect: sparkShoot
  length: 160
}
```
