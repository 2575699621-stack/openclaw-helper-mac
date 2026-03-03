const os = require('os');
const { exec } = require('child_process');
const util = require('util');
const execPromise = util.promisify(exec);

class DeviceInfo {
  // 获取本机 IP 地址（局域网 IP）
  getLocalIP() {
    const interfaces = os.networkInterfaces();
    
    for (const name of Object.keys(interfaces)) {
      for (const iface of interfaces[name]) {
        // 跳过内部和非 IPv4 地址
        if (iface.family === 'IPv4' && !iface.internal) {
          return iface.address;
        }
      }
    }
    
    return '未获取到';
  }

  // 获取当前用户名
  getUsername() {
    return os.userInfo().username;
  }

  // 获取 SSH 端口
  async getSSHPort() {
    const platform = os.platform();
    
    if (platform === 'darwin') {
      // macOS: 检查 sshd_config
      try {
        const { stdout } = await execPromise('grep "^Port" /etc/ssh/sshd_config 2>/dev/null');
        const match = stdout.match(/Port\s+(\d+)/i);
        return match ? parseInt(match[1]) : 22;
      } catch (error) {
        return 22;
      }
    } else if (platform === 'win32') {
      // Windows
      try {
        const { stdout } = await execPromise('type "C:\\ProgramData\\ssh\\sshd_config" 2>nul | findstr /i "^Port"');
        const match = stdout.match(/Port\s+(\d+)/i);
        return match ? parseInt(match[1]) : 22;
      } catch (error) {
        return 22;
      }
    }
    
    return 22;
  }

  // 获取系统版本
  getSystemVersion() {
    const platform = os.platform();
    
    if (platform === 'darwin') {
      // macOS
      const release = os.release();
      // macOS 版本映射（Darwin 版本 -> macOS 版本）
      const version = parseInt(release.split('.')[0]);
      const macosVersionMap = {
        23: 'macOS 14 Sonoma',
        22: 'macOS 13 Ventura',
        21: 'macOS 12 Monterey',
        20: 'macOS 11 Big Sur',
        19: 'macOS 10.15 Catalina',
        18: 'macOS 10.14 Mojave'
      };
      return macosVersionMap[version] || `macOS (Darwin ${release})`;
    } else if (platform === 'win32') {
      // Windows
      const release = os.release();
      const version = parseInt(release.split('.')[0]);
      if (version >= 10) {
        return release.includes('22000') ? 'Windows 11' : 'Windows 10';
      }
      return `Windows ${release}`;
    }
    
    return `${platform} ${os.release()}`;
  }

  // 获取 OpenClaw 版本
  async getOpenClawVersion() {
    const platform = os.platform();
    const cmd = platform === 'win32' ? 'openclaw --version 2>nul' : 'openclaw --version 2>/dev/null';
    
    try {
      const { stdout } = await execPromise(cmd);
      return stdout.trim();
    } catch (error) {
      return '未安装';
    }
  }

  // 获取完整设备信息
  async getDeviceInfo() {
    const sshPort = await this.getSSHPort();
    const openclawVersion = await this.getOpenClawVersion();
    
    return {
      ip: this.getLocalIP(),
      username: this.getUsername(),
      sshPort: sshPort,
      system: this.getSystemVersion(),
      openclawVersion: openclawVersion,
      hostname: os.hostname(),
      platform: os.platform(),
      arch: os.arch()
    };
  }
}

module.exports = DeviceInfo;
