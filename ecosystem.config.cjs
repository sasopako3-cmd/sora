module.exports = {
    apps: [
        {
            name: 'nour-coches-app',
            script: './backend/server.cjs',
            env: {
                NODE_ENV: 'production',
                PORT: 3001
            },
            instances: 1,
            autorestart: true,
            watch: false,
            max_memory_restart: '1G'
        }
    ]
};
