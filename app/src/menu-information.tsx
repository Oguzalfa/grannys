import type { CatalogueItem, Category, Selection } from './lib/grannys-menu'
import { catalogue, getSteps } from './lib/grannys-menu'

// These are direct ingredient identities in the menu, not supplier allergen profiles.
// Exact matches keep coconut distinct from walnut and peanuts distinct from tree nuts.
const namedIngredients: Record<string, string> = {
  'Sütlü çikolata': 'Süt',
  'Süt reçeli': 'Süt',
  'Kaşar peyniri': 'Süt',
  'Tereyağı': 'Süt',
  'Ekstra kaşar peyniri': 'Süt',
  'Ekstra tereyağı': 'Süt',
  'Fındıklı çikolata': 'Fındık',
  'Fındık': 'Fındık',
  'Ceviz': 'Ceviz',
  'Kavrulmuş yer fıstığı': 'Yer fıstığı',
  'Antep fıstığı': 'Antep fıstığı',
  'Antep fıstıklı çikolata': 'Antep fıstığı',
}

export const allergenInIngredient = (ingredient: string) => namedIngredients[ingredient]
const namedAllergens = (ingredients: string[]) =>
  [...new Set(ingredients.map(allergenInIngredient).filter(Boolean))]

export function selectionIngredients(category: Category, selections: Selection) {
  const base = catalogue.find(item => item.category === category && item.baseId === selections.base?.[0])
  const added = getSteps(category).filter(step => step.id !== 'base').flatMap(step =>
    step.options.filter(option => selections[step.id]?.includes(option.id)).map(option => option.name)
  )
  return { base, added }
}

export function FoodInformation({ item, added = [] }: { item?: CatalogueItem; added?: string[] }) {
  const core = namedAllergens(item?.coreIngredients ?? [])
  const selected = namedAllergens(added)
  return <section className="food-information" aria-label="Alerjen ve porsiyon bilgisi">
    <h3>Alerjen ve porsiyon bilgisi</h3>
    {core.length > 0 && <p>Menü tarifinde adı geçen alerjenler · <strong>{core.join(', ')}</strong></p>}
    {selected.length > 0 && <p>Seçtiğin eklemelerde · <strong>{selected.join(', ')}</strong></p>}
    <p>Bu ürünün tam alerjen listesi, çapraz temas bilgisi ve porsiyon enerjisi henüz menüde doğrulanmadı. Alerjin varsa seçim yapmadan önce şubeden bu ürüne ait yazılı bilgiyi iste.</p>
  </section>
}

export function ExtraInformation({ name }: { name: string }) {
  const allergen = allergenInIngredient(name)
  return <div className="extra-information">
    {allergen && <p>Malzemede adı geçen alerjen · <strong>{allergen}</strong></p>}
    <p>{allergen ? 'Porsiyon enerjisi ve tam alerjen bilgisi için şubeye danışabilirsin.' :
      'İçerik, alerjenler ve porsiyon enerjisi seçtiğin çeşide bağlıdır. Seçimden önce şubeden çeşide ait bilgiyi iste.'}</p>
  </div>
}

export function MenuPrices() {
  return <div className="price-information">
    <p>Fiyatlar Türk lirasıdır ve tüm vergileri içerir. İsteğe bağlı ekstraların birim fiyatları aşağıdadır.</p>
    <p>Basılı fiyat listesini ve ürünlere ait gıda bilgisini şube ekibinden de isteyebilirsin.</p>
  </div>
}

export function CardInformation({ expanded = false }: { expanded?: boolean }) {
  return <details className="club-fold" open={expanded || undefined}><summary>Kartım ve bilgilerim</summary>
    <p>Sepetin, masa seçimin ve tarif defterin bu tarayıcıda saklanır. Kart, Pembe Bilet veya Ayın Tarifi bölümünü açtığında tarayıcına kartını tanımak için bir çerez kaydedilir. Bu çerezin süresi 400 gündür.</p>
    <p>Fiş kodunu eklediğinde fiş, ürün kategorisi, damga ve ikram kayıtları kartınla ilişkilendirilir. Oy verirsen seçimin de kartına bağlanır. Kart hizmeti Vercel, kayıtların saklanması Neon üzerinden sağlanır.</p>
    <p>Bir Pembe Bilet oluşturursan bağlantıyı bilenler tarif adını ve malzemelerini görür. Yedekleme yaparsan tariflerin ve tarif notların da sunucuya kaydedilir. Tarif adına veya notlara kişisel bilgi yazma.</p>
    <a href="https://grannyswaffles.com.tr/iletisim/" target="_blank" rel="noopener noreferrer">Granny’s marka iletişimi</a>
  </details>
}
