const Dashboard = require('./Dashboard');

describe('Dashboard Component', () => {
  let dashboard;

  beforeEach(() => {
    dashboard = new Dashboard();
  });

  test('should have correct title', () => {
    expect(dashboard.title).toBe('Admin Dashboard');
  });

  test('should return stats', () => {
    const stats = dashboard.getStats();
    expect(stats).toHaveProperty('users');
    expect(stats).toHaveProperty('orders');
    expect(stats).toHaveProperty('revenue');
    expect(stats.users).toBeGreaterThan(0);
  });

  test('should render dashboard HTML', () => {
    const html = dashboard.render();
    expect(html).toContain('Admin Dashboard');
    expect(html).toContain('Version:');
    expect(html).toContain('Users:');
  });

  test('should display correct stats in render', () => {
    const html = dashboard.render();
    const stats = dashboard.getStats();
    expect(html).toContain(`Users: ${stats.users}`);
    expect(html).toContain(`Orders: ${stats.orders}`);
  });
});
