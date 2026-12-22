# Operación Meridiano 🕵️‍♀️🌍

> Juego web para móvil de detectives que persiguen a una ladrona por el mundo siguiendo pistas geográficas.
> *(EN: Operation Meridian)*

**Estado:** en construcción — prototipo `v0.1 jugable` en 15 días (22/12/2026 → 05/01/2027).
Sigue el avance en el [milestone v0.1 jugable](https://github.com/alainbit88/operacion-meridiano/milestone/1) y en el [CHANGELOG](CHANGELOG.md).

## Concepto

La **Oficina Meridiano** recibe un aviso: **La Urraca**, ladrona elegante y teatral, ha robado otro objeto único y ha huido. Deja siempre su firma: una pluma blanca y negra y una nota en verso.

Tú guías a los detectives **Nora Ceiba** (veterana, lee a la gente) y **Mateo "Mapa" Ortega** (novato, memoria fotográfica para banderas, idiomas y mapas), con la ayuda de **Norte**, un reloj‑brújula con IA y voz de locutor de radio antigua.

- 🕰️ Partidas cortas de **5–10 minutos**, pensadas para el móvil.
- 🗺️ Ciudades reales con fotos de licencia libre.
- 📱 Pistas modernas en un mundo de espías de los años 60: publicaciones falsas de **Tita Selfie**, documentos falsificados del **Barón Fotocopia**, etiquetas de maleta de **Míster Equipaje** (la banda **El Nido**).
- 🗂️ Archivo de países que se desbloquea al viajar (útil también en clase).
- 🌐 Español e inglés.

## Cómo jugar

> El juego estará en línea a partir del **día 3** en **https://alainbit88.github.io/operacion-meridiano/**

1. Abre el enlace en el navegador del móvil (no hace falta instalar nada).
2. Acepta el caso que te da La Jefa.
3. En cada ciudad, interroga a testigos y examina las pistas.
4. Deduce a qué país huyó La Urraca y viaja antes de que se acabe el reloj.
5. Emite la orden de arresto correcta y recupera el objeto robado.

### Jugar en local

Es HTML/CSS/JS sin servidor ni dependencias. Clona el repo y abre `index.html`, o sirve la carpeta:

```bash
git clone https://github.com/alainbit88/operacion-meridiano.git
cd operacion-meridiano
python3 -m http.server 8000   # y abre http://localhost:8000
```

## Estructura

```
├── index.html          # (día 3) punto de entrada del juego
├── src/                # código JS y CSS
├── data/               # datos de ciudades y casos (JSON)
├── assets/             # arte y fotos (ver ASSETS-LICENSE)
├── docs/               # diseño: personajes, estilo, plan
├── scripts/            # validaciones usadas por CI
└── .github/            # plantillas y workflows de Actions
```

## Cómo se trabaja

- `main` recibe cambios solo por Pull Request (fusión *squash*).
- Una rama por día: `feat/…`, `docs/…`, `chore/…`, `fix/…`.
- Commits convencionales en español: `feat:`, `fix:`, `docs:`, `chore:`, `ci:`.
- Cada PR cierra su issue (`Closes #N`) y actualiza el [CHANGELOG](CHANGELOG.md).
- GitHub Actions valida HTML/JS y los JSON de ciudades en cada PR.

## Nota legal

**Operación Meridiano** es un proyecto original. Está *inspirado* en el género de juegos educativos de persecución por el mundo, pero **no usa ni deriva de ninguna marca, personaje, arte, música ni texto de terceros**. Todos los nombres, personajes, historias y arte son creación propia.

- **Código:** licencia [MIT](LICENSE).
- **Arte, personajes, nombres y textos narrativos:** © Alain Quintero Garcia, todos los derechos reservados — ver [ASSETS-LICENSE](ASSETS-LICENSE).
- **Fotos de ciudades:** solo de [Wikimedia Commons](https://commons.wikimedia.org/) con licencia libre; los créditos de cada foto se listan abajo.

## Créditos de fotos

*(Se completará el día 5 con autor, licencia y enlace de cada foto.)*

## Autor

Alain Quintero Garcia · [@alainbit88](https://github.com/alainbit88)
