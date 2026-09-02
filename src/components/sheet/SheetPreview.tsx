import { traitLabels, type Character, type Trait } from '../../types';
import { Meter } from '../ui/Meter';
import styles from './SheetPreview.module.css';

const domainTypeLabel = { Ability: 'Habilidade', Spell: 'Magia', Grimoire: 'Grimório' };

export function SheetPreview({ character: c }: { character: Character }) {
  const damage = (name: keyof Character['thresholds']) => c.thresholds[name] + c.level;
  return (
    <div className={styles.sheetDocument}>
      <article className={styles.sheet}>
        <SheetHeader page={1} />
        <div className={styles.identity}>
          <div>
            <b>{c.name || 'Seu personagem'}</b>
            <span>Nome</span>
          </div>
          <div>
            <b>{c.heritage || '—'}</b>
            <span>Herança</span>
          </div>
          <div>
            <b>{c.classe || '—'}</b>
            <span>Classe</span>
          </div>
          <div>
            <b>{c.subclass || '—'}</b>
            <span>Subclasse</span>
          </div>
          <div>
            <b>Nível {c.level}</b>
            <span>Proficiência {c.proficiency}</span>
          </div>
        </div>
        <div className={styles.sheetGrid}>
          <section className={styles.sheetBox}>
            <h3>ATRIBUTOS</h3>
            {(Object.keys(c.traits) as Trait[]).map((key) => (
              <div className={styles.stat} key={key}>
                <span>{traitLabels[key]}</span>
                <b>
                  {c.traits[key] >= 0 ? '+' : ''}
                  {c.traits[key]}
                </b>
              </div>
            ))}
          </section>
          <section className={styles.sheetBox}>
            <h3>ESPERANÇA &amp; DEFESA</h3>
            <div className={styles.meters}>
              <Meter label="Esperança" value={c.hope} />
              <Meter label="Armadura ativa" value={c.armor} />
              <Meter label="Evasão" value={c.evasion} />
            </div>
            <h3 className={styles.subhead}>SAÚDE &amp; DANO</h3>
            <div className={styles.health}>
              <Meter label="PV" value={c.health} />
              <Meter label="Fadiga" value={c.stress} />
            </div>
            <div className={styles.thresholds}>
              <span>
                Abaixo de <b>{damage('lower')}</b>
              </span>
              <span>
                Acima de <b>{damage('higher')}</b>
              </span>
            </div>
          </section>
          <section className={`${styles.sheetBox} ${styles.experiences}`}>
            <h3>EXPERIÊNCIAS</h3>
            {c.experiences.map((entry, i) => (
              <p key={i}>{entry || '—'}</p>
            ))}
            <h3 className={styles.subhead}>INVENTÁRIO</h3>
            {c.inventory.map((entry, i) => (
              <p key={i}>{entry || '—'}</p>
            ))}
          </section>
        </div>
        <section className={`${styles.sheetBox} ${styles.weapons}`}>
          <h3>ARMAS ATIVAS</h3>
          {c.weapons.map((weapon, i) => (
            <div className={styles.weapon} key={i}>
              <b>
                {i === 0 ? 'PRIMÁRIA' : 'SECUNDÁRIA'} · {weapon.name || 'Sem arma'}
              </b>
              <span>
                {traitLabels[weapon.trait]} · {weapon.range} · {weapon.dice} {weapon.damageType}
              </span>
              <small>{weapon.feature}</small>
            </div>
          ))}
        </section>
        <SheetFooter gold={c.gold} />
      </article>
      <article className={styles.sheet}>
        <SheetHeader page={2} />
        <section className={`${styles.sheetBox} ${styles.lorePage}`}>
          <h3>BIOGRAFIA</h3>
          <div className={styles.bioLayout}>
            {c.photoDataUrl ? (
              <img src={c.photoDataUrl} alt={`Retrato de ${c.name || 'personagem'}`} />
            ) : (
              <div className={styles.photoPlaceholder}>
                RETRATO
                <br />
                DO HERÓI
              </div>
            )}
            <div>
              <h4>{c.name || 'Seu personagem'}</h4>
              <p>
                {c.bio ||
                  'Registre aqui a história, motivações, relações e detalhes marcantes do seu personagem.'}
              </p>
            </div>
          </div>
        </section>
        <SheetFooter gold={c.gold} />
      </article>
      <article className={styles.sheet}>
        <SheetHeader page={3} />
        <section className={`${styles.sheetBox} ${styles.records}`}>
          <h3>HABILIDADES</h3>
          {c.abilities.length ? (
            c.abilities.map((ability, index) => (
              <div className={styles.record} key={index}>
                <b>{ability.name || 'Habilidade sem nome'}</b>
                <span>
                  {ability.source || 'Origem não definida'} · nível {ability.level}
                </span>
                <p>{ability.description}</p>
                <small>{ability.effect}</small>
              </div>
            ))
          ) : (
            <p className={styles.emptyCopy}>Nenhuma habilidade adicionada.</p>
          )}
          <h3 className={styles.subhead}>CARTAS DE DOMÍNIO</h3>
          {c.domainCards.length ? (
            c.domainCards.map((card, index) => (
              <div className={styles.record} key={index}>
                <b>{card.name || 'Carta sem nome'}</b>
                <span>
                  {card.domain || 'Domínio não definido'} · nível {card.level} ·{' '}
                  {domainTypeLabel[card.type]} · custo de recordação {card.recallCost}
                </span>
                <p>{card.feature}</p>
              </div>
            ))
          ) : (
            <p className={styles.emptyCopy}>Nenhuma carta de domínio adicionada.</p>
          )}
        </section>
        <SheetFooter gold={c.gold} />
      </article>
    </div>
  );
}

function SheetHeader({ page }: { page: number }) {
  return (
    <div className={styles.sheetTitle}>
      <span>DAGGER</span>
      <strong>HEART</strong>
      <em>Ficha de personagem · Página {page}</em>
    </div>
  );
}

function SheetFooter({ gold }: { gold: Character['gold'] }) {
  return (
    <footer>
      <span>
        Ouro: {gold.bags} bolsas · {gold.handfuls} punhados · {gold.coins} baús
      </span>
      <span>Built by Rafael · 2026</span>
    </footer>
  );
}
