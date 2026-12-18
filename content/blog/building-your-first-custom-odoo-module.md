---
title: "Building Your First Custom Odoo Module"
date: "2026-11-20"
excerpt: "A practical walkthrough of the files, models and views you need to ship a clean custom module in Odoo."
tags: ["Odoo", "Python"]
---

Odoo is very good at standard business workflows, but almost every real company needs something a little different. A **custom module** is how you add that behaviour without touching Odoo's core code, so upgrades stay manageable.

## The minimum structure

A module is just a Python package with a manifest:

```
my_module/
├── __init__.py
├── __manifest__.py
├── models/
│   ├── __init__.py
│   └── delivery_slot.py
├── views/
│   └── delivery_slot_views.xml
└── security/
    └── ir.model.access.csv
```

The manifest tells Odoo what your module depends on and which data files to load:

```python
{
    "name": "Delivery Slots",
    "version": "17.0.1.0.0",
    "depends": ["sale"],
    "data": [
        "security/ir.model.access.csv",
        "views/delivery_slot_views.xml",
    ],
    "license": "LGPL-3",
}
```

## Defining a model

```python
from odoo import api, fields, models

class DeliverySlot(models.Model):
    _name = "delivery.slot"
    _description = "Delivery Slot"

    name = fields.Char(required=True)
    start = fields.Datetime(required=True)
    end = fields.Datetime(required=True)
    capacity = fields.Integer(default=10)

    @api.constrains("start", "end")
    def _check_dates(self):
        for slot in self:
            if slot.end <= slot.start:
                raise ValueError("End must be after start")
```

## Tips that save time later

- **Always add access rules.** A model without an `ir.model.access.csv` entry is invisible to normal users.
- **Inherit, don't copy.** Use `_inherit` and XPath view inheritance instead of duplicating core views.
- **Keep computed fields cheap.** Use `store=True` only when you need to search or group by the field.
- **Version your module** the same way as Odoo (`17.0.x.y.z`); it makes migrations much clearer.

Once these basics are in place, the rest is the fun part: modelling the business properly.
