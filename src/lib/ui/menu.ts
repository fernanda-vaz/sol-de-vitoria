/** Liga cada <dialog data-menu> ao botão anterior a ele e fecha ao escolher um item. */
export function iniciarMenus() {
  for (const menu of document.querySelectorAll<HTMLDialogElement>('dialog[data-menu]')) {
    menu.previousElementSibling?.addEventListener('click', () => menu.showModal())
    for (const item of menu.querySelectorAll('button, a'))
      item.addEventListener('click', () => menu.close())
  }
}
