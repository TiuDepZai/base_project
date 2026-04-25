// module.exports = {
//   apps: [
//     {
//       name: 'backend',
//       script: './backend/server.js',
//       cwd: './backend',
//       env: {
//         NODE_ENV: 'development',
//         PORT: 5001,
//         MONGO_URI: 'mongodb://localhost:27017/taskmanager',
//         JWT_SECRET: 'your_jwt_secret_here'
//       },
//       env_production: {
//         NODE_ENV: 'production',
//         PORT: 5001,
//         MONGO_URI: 'mongodb://localhost:27017/taskmanager',
//         JWT_SECRET: 'your_jwt_secret_here'
//       },
//       instances: 1,
//       autorestart: true,
//       watch: false,
//       max_memory_restart: '1G',
//       error_file: './logs/err.log',
//       out_file: './logs/out.log',
//       log_file: './logs/combined.log',
//       time: true
//     }
//   ]
// };

