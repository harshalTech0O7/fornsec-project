function openLinkedService() {
  const target = document.getElementById(window.location.hash.slice(1));
  if (target?.matches('details[name="webdev-services"]')) target.open = true;
}

openLinkedService();
window.addEventListener('hashchange', openLinkedService);
