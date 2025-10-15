# functional requirements and notes

Light and Dark mode toggle1 ---take system preference by but can overide by a tooggle
- what HTML mark up to use (accesible)
- switching between dark mode and light mode via JS & prefers-color-scheme media query
- three option toggle: dark/light/system :pref -- https://codepen.io/renddrew/pen/bRomab

- Use fieldset, legend, radio inputs 

CSS variables (custom properties) :ref https://css-tricks.com/updating-a-css-variable-with-javascript/
 To update css using javascript we use style.setProperty(propertyName, value, priority)



accessibility 
- Heading use correct heading tags
- screenreader-only text for card titles/username 


TOGGLE JAVASCRIP

    document.addEventListener('DOMContentLoaded', () => {
      const htmlElement = document.documentElement; // Or document.body
      const themeToggle = document.getElementById('theme-toggle');

      // Function to apply a theme
      const applyTheme = (theme) => {
        htmlElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
      };

      // Load saved theme or detect system preference
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme) {
        applyTheme(savedTheme);
      } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        applyTheme('dark'); // Apply dark if system prefers it
      } else {
        applyTheme('light'); // Default to light
      }

      // Toggle theme on button click
      themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        applyTheme(newTheme);
      });
    });

    ## Deploying your project

      As mentioned above, there are many ways to host your project for free. Our recommended hosts are:

      - [GitHub Pages](https://pages.github.com/)
      - [Vercel](https://vercel.com/)
      - [Netlify](https://www.netlify.com/)

      
function htmlTask() {
    return src('*.html')
        .pipe(dest('dist'));
}

function imgTask() {
    return src('images/**/*')
        .pipe(dest('dist/images'));
}

function phpTask() {
    return src('app/php/**/*.php')
    .pipe(dest('dist'));
} 