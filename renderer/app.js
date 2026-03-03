// 状态管理
let isConnected = false;
let deviceInfo = null;
let frpPort = null;
const studentId = 'student-test'; // 测试用，后续从配置读取

// DOM 元素
const statusDot = document.getElementById('statusDot');
const statusText = document.getElementById('statusText');
const connectBtn = document.getElementById('connectBtn');
const getInfoBtn = document.getElementById('getInfoBtn');
const infoSection = document.getElementById('infoSection');
const portSection = document.getElementById('portSection');
const copyInfoBtn = document.getElementById('copyInfoBtn');
const copySshBtn = document.getElementById('copySshBtn');

// 更新状态显示
function updateStatus(status) {
  statusDot.className = 'status-dot';
  
  switch (status) {
    case 'connected':
      statusDot.classList.add('connected');
      statusText.textContent = '已连接';
      connectBtn.textContent = '断开连接';
      connectBtn.className = 'btn btn-primary';
      connectBtn.disabled = false; // 确保按钮可点击
      isConnected = true;
      break;
    case 'connecting':
      statusDot.classList.add('connecting');
      statusText.textContent = '连接中...';
      connectBtn.disabled = true;
      break;
    case 'disconnected':
      statusText.textContent = '未连接';
      connectBtn.textContent = '连接到管理端';
      connectBtn.className = 'btn btn-primary';
      connectBtn.disabled = false;
      isConnected = false;
      portSection.style.display = 'none';
      copySshBtn.style.display = 'none';
      break;
  }
}

// 获取设备信息
async function getDeviceInfo() {
  try {
    deviceInfo = await window.api.getDeviceInfo();
    
    // 显示信息区域
    infoSection.style.display = 'block';
    
    // 填充设备信息
    document.getElementById('studentId').textContent = studentId;
    document.getElementById('localIp').textContent = deviceInfo.ip;
    document.getElementById('username').textContent = deviceInfo.username;
    document.getElementById('sshPort').textContent = deviceInfo.sshPort;
    document.getElementById('system').textContent = deviceInfo.system;
    document.getElementById('openclawVersion').textContent = deviceInfo.openclawVersion;
    
    // 如果已连接，显示端口信息
    if (isConnected && frpPort) {
      showPortInfo();
    }
  } catch (error) {
    alert('获取设备信息失败: ' + error.message);
  }
}

// 显示端口信息
function showPortInfo() {
  portSection.style.display = 'block';
  document.getElementById('frpPort').textContent = frpPort;
  
  const sshCommand = `ssh -p ${frpPort} ${deviceInfo.username}@your-server.com`;
  document.getElementById('sshCommand').textContent = sshCommand;
  
  copySshBtn.style.display = 'block';
}

// 连接/断开
async function toggleConnection() {
  if (isConnected) {
    // 断开连接
    connectBtn.disabled = true;
    connectBtn.textContent = '断开中...';
    
    const result = await window.api.disconnect();
    
    if (result.success) {
      updateStatus('disconnected');
      frpPort = null;
    }
  } else {
    // 连接
    updateStatus('connecting');
    const result = await window.api.connect(studentId);
    
    if (result.success) {
      frpPort = result.port;
      updateStatus('connected');
      
      // 如果已经获取过设备信息，显示端口
      if (deviceInfo) {
        showPortInfo();
      }
    } else {
      updateStatus('disconnected');
      alert('连接失败: ' + result.error);
    }
  }
}

// 复制全部信息
function copyAllInfo() {
  if (!deviceInfo) return;
  
  let text = `=== 设备信息 ===
学员 ID: ${studentId}
本机 IP: ${deviceInfo.ip}
用户名: ${deviceInfo.username}
SSH 端口: ${deviceInfo.sshPort}
系统: ${deviceInfo.system}
OpenClaw: ${deviceInfo.openclawVersion}`;

  if (frpPort) {
    text += `\n\nfrp 分配端口: ${frpPort}`;
    text += `\n\nSSH 连接命令:\nssh -p ${frpPort} ${deviceInfo.username}@your-server.com`;
  }
  
  navigator.clipboard.writeText(text).then(() => {
    copyInfoBtn.textContent = '✓ 已复制';
    setTimeout(() => {
      copyInfoBtn.textContent = '复制全部信息';
    }, 2000);
  });
}

// 复制 SSH 命令
function copySshCommand() {
  if (!deviceInfo || !frpPort) return;
  
  const sshCommand = `ssh -p ${frpPort} ${deviceInfo.username}@your-server.com`;
  
  navigator.clipboard.writeText(sshCommand).then(() => {
    copySshBtn.textContent = '✓ 已复制';
    setTimeout(() => {
      copySshBtn.textContent = '复制 SSH 命令';
    }, 2000);
  });
}

// 事件监听
connectBtn.addEventListener('click', toggleConnection);
getInfoBtn.addEventListener('click', getDeviceInfo);
copyInfoBtn.addEventListener('click', copyAllInfo);
copySshBtn.addEventListener('click', copySshCommand);

// 初始化
updateStatus('disconnected');
