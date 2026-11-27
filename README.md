# ✝️ JESUS — Compra. Condividi. Amen.

![JESUS](carta-jesus.webp)

Meme coin ERC-20 (Ethereum / Base) con regole cabalistiche **scritte nel contratto**, non solo promesse.

## I tre comandamenti (obbligatori, nel codice)

| # | Regola | Come funziona |
|---|--------|---------------|
| 1 | **La Creazione** | 777.777.777 JESUS. Nessuna nuova emissione, mai. |
| 2 | **Ama il prossimo** | Acquisto minimo 7 JESUS. A ogni acquisto, 3 JESUS vanno automaticamente a **chi ha comprato prima di te**. Compri 100, ne ricevi 97. |
| 3 | **Le Ore Sacre** | Puoi vendere sul DEX solo dalle **03:00 alle 03:07** e dalle **07:00 alle 07:07 UTC**. Fuori da queste finestre la vendita fallisce. |

I trasferimenti tra wallet sono sempre liberi.

## Rituali della community (volontari)

4. **Le Tre Benedizioni** — dopo tre regali diventi *Benedetto*.
5. **Il Settimo Sigillo** — regala a sette wallet diversi.
6. **Il Settimo Giorno** — ogni domenica i 7 meme della settimana.
7. **La Confessione** — «Padre, ho comprato il massimo».

## ⚠️ Avvertenze

- JESUS è un meme coin **senza valore intrinseco**, solo per divertimento. Non è un investimento.
- Per la regola 3 **puoi vendere solo 14 minuti al giorno**. Gli scanner lo segnaleranno come "honeypot": è voluto e dichiarato.
- Il proprietario è esente dalle regole finché non chiama `renounceOwnership()` (serve per aggiungere liquidità).

## Sviluppo

```bash
npm install
npx hardhat test
```

Contratto: [`contracts/Jesus.sol`](contracts/Jesus.sol) · Licenza MIT
