const App = require('./App');

describe('App Component', () => {
  test('should render app title', () => {
    const app = App();
    const html = app.render();
    expect(html).toContain('Monorepo Frontend');
  });

  test('should display version', () => {
    const app = App();
    const html = app.render();
    expect(html).toContain('Version:');
  });

  test('should have app class', () => {
    const app = App();
    const html = app.render();
    expect(html).toContain('class="app"');
  });
});
