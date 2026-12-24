/**
 * Поле-ловушка от ботов: человеку не видно, бот его заполняет.
 * Ставить последним в форме. `inert` не даёт сфокусировать его ни Tab-ом, ни showModal(),
 * иначе окно заявки отдаст фокус ловушке и текст человека уйдёт в неё.
 */
export function Honeypot() {
  return (
    <div inert aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden opacity-0">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" />
    </div>
  );
}
