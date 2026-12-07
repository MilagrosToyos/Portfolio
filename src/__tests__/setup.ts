// Los tests arrancan con el navegador en español, como la mayoría de quienes visitan el sitio.
// (jsdom trae 'en-US' por defecto, y el sitio elige el idioma según el navegador.)
Object.defineProperty(window.navigator, 'languages', { value: ['es-AR', 'es'], configurable: true })
Object.defineProperty(window.navigator, 'language', { value: 'es-AR', configurable: true })
