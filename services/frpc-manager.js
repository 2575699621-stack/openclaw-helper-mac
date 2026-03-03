const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

class FrpcManager {
  constructor() {
    this.process = null;
    // 本地测试：模拟 frpc
    this.mockMode = true;
  }

  start(studentId) {
    return new Promise((resolve, reject) => {
      if (this.mockMode) {
        // 模拟模式：随机生成端口
        setTimeout(() => {
          const mockPort = 10000 + Math.floor(Math.random() * 10000);
          console.log(`[Mock] frpc 已启动，学员 ${studentId}，端口: ${mockPort}`);
          resolve(mockPort);
        }, 1500);
        return;
      }

      // 真实模式（后续实现）
      const frpcPath = path.join(__dirname, '../bin/frpc.exe');
      const configPath = path.join(__dirname, '../bin/frpc.ini');

      // 检查 frpc 是否存在
      if (!fs.existsSync(frpcPath)) {
        reject(new Error('frpc.exe 不存在，请先下载'));
        return;
      }

      // 生成配置
      const config = this.generateConfig(studentId);
      fs.writeFileSync(configPath, config);

      // 启动 frpc
      this.process = spawn(frpcPath, ['-c', configPath]);

      // 捕获输出，解析端口
      this.process.stdout.on('data', (data) => {
        const output = data.toString();
        console.log('[frpc]', output);
        
        // 解析端口号
        const match = output.match(/remote_port=(\d+)/);
        if (match) {
          const port = parseInt(match[1]);
          resolve(port);
        }
      });

      this.process.stderr.on('data', (data) => {
        console.error('[frpc error]', data.toString());
      });

      this.process.on('error', (err) => {
        reject(err);
      });

      this.process.on('close', (code) => {
        console.log(`[frpc] 进程退出，代码: ${code}`);
        this.process = null;
      });

      // 超时处理
      setTimeout(() => {
        if (this.process && !this.process.killed) {
          reject(new Error('frpc 启动超时'));
        }
      }, 10000);
    });
  }

  stop() {
    if (this.mockMode) {
      console.log('[Mock] frpc 已停止');
      return;
    }

    if (this.process) {
      this.process.kill();
      this.process = null;
    }
  }

  generateConfig(studentId) {
    return `
[common]
server_addr = your-server.com
server_port = 7000
token = your-frp-token

[ssh-${studentId}]
type = tcp
local_ip = 127.0.0.1
local_port = 22
remote_port = 0
    `.trim();
  }
}

module.exports = FrpcManager;
