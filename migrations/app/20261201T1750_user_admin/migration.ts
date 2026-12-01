#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/98b113b8358686ad9af9864a41ea9ae3d8f526a290055536c92f788c468e30d6/contract';
import endContract from '../../snapshots/98b113b8358686ad9af9864a41ea9ae3d8f526a290055536c92f788c468e30d6/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/9a94aad32a67e1a6176c3bda1af1fc073195cd62237416be47618a34dad428ef/contract';
import startContract from '../../snapshots/9a94aad32a67e1a6176c3bda1af1fc073195cd62237416be47618a34dad428ef/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, lit } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'user',
        column: col('admin', 'bool', {
          notNull: true,
          default: lit(false),
          codecRef: { codecId: 'pg/bool@1' },
        }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
