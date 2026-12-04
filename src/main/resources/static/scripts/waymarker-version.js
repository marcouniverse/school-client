const toggle = document.getElementById('child-version-toggle');
const adultVersion = document.getElementById('adult-version');
const childVersion = document.getElementById('child-version');

toggle.addEventListener('click', () =>{
    const showChildVersion = childVersion.hidden;

    childVersion.hidden = !showChildVersion;
    adultVersion.hidden = showChildVersion;
    toggle.setAttribute('aria-pressed', String(showChildVersion));
});