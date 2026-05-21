const { getAppVersion } = require('@monorepo/shared');

class Dashboard {
  constructor() {
    this.version = getAppVersion();
    this.title = 'Admin Dashboard';
  }

  getStats() {
    return {
      users: 150,
      orders: 320,
      revenue: 45000
    };
  }

  render() {
    const stats = this.getStats();
    return `
      <div class="dashboard">
        <h1>${this.title}</h1>
        <p>Version: ${this.version}</p>
        <div class="stats">
          <div>Users: ${stats.users}</div>
          <div>Orders: ${stats.orders}</div>
          <div>Revenue: $${stats.revenue}</div>
        </div>
      </div>
    `;
  }
}

module.exports = Dashboard;
