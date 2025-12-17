// ==================== 登录注册功能类 ====================
class AuthSystem {
    constructor() {
        // 获取DOM元素
        this.loginForm = document.getElementById('loginForm');
        this.registerForm = document.getElementById('registerForm');
        this.switchButtons = document.querySelectorAll('.switch-form');
        
        // 登录表单元素
        this.loginFormElement = document.getElementById('loginFormElement');
        this.loginEmail = document.getElementById('loginEmail');
        this.loginPassword = document.getElementById('loginPassword');
        this.toggleLoginPassword = document.getElementById('toggleLoginPassword');
        
        // 注册表单元素
        this.registerFormElement = document.getElementById('registerFormElement');
        this.registerName = document.getElementById('registerName');
        this.registerEmail = document.getElementById('registerEmail');
        this.registerPassword = document.getElementById('registerPassword');
        this.confirmPassword = document.getElementById('confirmPassword');
        this.toggleRegisterPassword = document.getElementById('toggleRegisterPassword');
        this.agreeTerms = document.getElementById('agreeTerms');
        
        // 绑定事件
        this.bindEvents();
    }

    // ==================== 绑定所有事件 ====================
    bindEvents() {
        // 表单切换
        this.switchButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.switchForm(btn.dataset.target);
            });
        });

        // 密码显示/隐藏
        this.toggleLoginPassword.addEventListener('click', () => {
            this.togglePasswordVisibility(this.loginPassword, this.toggleLoginPassword);
        });

        this.toggleRegisterPassword.addEventListener('click', () => {
            this.togglePasswordVisibility(this.registerPassword, this.toggleRegisterPassword);
        });

        // 登录表单提交
        this.loginFormElement.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        // 注册表单提交
        this.registerFormElement.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleRegister();
        });

        // 密码强度检测
        this.registerPassword.addEventListener('input', () => {
            this.checkPasswordStrength();
        });

        // 实时验证
        this.loginEmail.addEventListener('blur', () => this.validateEmail(this.loginEmail, 'loginEmailError'));
        this.registerEmail.addEventListener('blur', () => this.validateEmail(this.registerEmail, 'registerEmailError'));
        this.registerName.addEventListener('blur', () => this.validateUsername());
        this.confirmPassword.addEventListener('blur', () => this.validatePasswordMatch());
    }

    // ==================== 切换登录/注册表单 ====================
    switchForm(target) {
        if (target === 'login') {
            this.loginForm.classList.add('active');
            this.registerForm.classList.remove('active');
        } else if (target === 'register') {
            this.registerForm.classList.add('active');
            this.loginForm.classList.remove('active');
        }
    }

    // ==================== 切换密码可见性 ====================
    togglePasswordVisibility(input, button) {
        if (input.type === 'password') {
            input.type = 'text';
            button.textContent = '🙈'; // 闭眼
        } else {
            input.type = 'password';
            button.textContent = '👁️'; // 睁眼
        }
    }

    // ==================== 验证邮箱格式 ====================
    validateEmail(input, errorId) {
        const email = input.value.trim();
        const errorElement = document.getElementById(errorId);
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email === '') {
            this.showError(input, errorElement, '邮箱不能为空');
            return false;
        } else if (!emailRegex.test(email)) {
            this.showError(input, errorElement, '邮箱格式不正确');
            return false;
        } else {
            this.clearError(input, errorElement);
            return true;
        }
    }

    // ==================== 验证用户名 ====================
    validateUsername() {
        const username = this.registerName.value.trim();
        const errorElement = document.getElementById('registerNameError');

        if (username === '') {
            this.showError(this.registerName, errorElement, '用户名不能为空');
            return false;
        } else if (username.length < 3) {
            this.showError(this.registerName, errorElement, '用户名至少3个字符');
            return false;
        } else if (username.length > 20) {
            this.showError(this.registerName, errorElement, '用户名最多20个字符');
            return false;
        } else {
            this.clearError(this.registerName, errorElement);
            return true;
        }
    }

    // ==================== 验证密码 ====================
    validatePassword(input, errorId) {
        const password = input.value;
        const errorElement = document.getElementById(errorId);

        if (password === '') {
            this.showError(input, errorElement, '密码不能为空');
            return false;
        } else if (password.length < 6) {
            this.showError(input, errorElement, '密码至少6个字符');
            return false;
        } else {
            this.clearError(input, errorElement);
            return true;
        }
    }

    // ==================== 验证密码匹配 ====================
    validatePasswordMatch() {
        const password = this.registerPassword.value;
        const confirm = this.confirmPassword.value;
        const errorElement = document.getElementById('confirmPasswordError');

        if (confirm === '') {
            this.showError(this.confirmPassword, errorElement, '请确认密码');
            return false;
        } else if (password !== confirm) {
            this.showError(this.confirmPassword, errorElement, '两次密码不一致');
            return false;
        } else {
            this.clearError(this.confirmPassword, errorElement);
            return true;
        }
    }

    // ==================== 检测密码强度 ====================
    checkPasswordStrength() {
        const password = this.registerPassword.value;
        const strengthBar = document.querySelector('.strength-fill');
        const strengthText = document.querySelector('.strength-text');

        if (password.length === 0) {
            strengthBar.className = 'strength-fill';
            strengthText.textContent = '';
            return;
        }

        let strength = 0;

        // 长度检查
        if (password.length >= 6) strength++;
        if (password.length >= 10) strength++;

        // 包含数字
        if (/\d/.test(password)) strength++;

        // 包含小写字母
        if (/[a-z]/.test(password)) strength++;

        // 包含大写字母
        if (/[A-Z]/.test(password)) strength++;

        // 包含特殊字符
        if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength++;

        // 设置强度等级
        if (strength <= 2) {
            strengthBar.className = 'strength-fill weak';
            strengthText.textContent = '弱';
            strengthText.style.color = '#ef4444';
        } else if (strength <= 4) {
            strengthBar.className = 'strength-fill medium';
            strengthText.textContent = '中等';
            strengthText.style.color = '#fbbf24';
        } else {
            strengthBar.className = 'strength-fill strong';
            strengthText.textContent = '强';
            strengthText.style.color = '#4ade80';
        }
    }

    // ==================== 显示错误信息 ====================
    showError(input, errorElement, message) {
        input.classList.add('error');
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }

    // ==================== 清除错误信息 ====================
    clearError(input, errorElement) {
        input.classList.remove('error');
        errorElement.textContent = '';
        errorElement.classList.remove('show');
    }

    // ==================== 处理登录 ====================
    handleLogin() {
        // 验证邮箱
        const emailValid = this.validateEmail(this.loginEmail, 'loginEmailError');
        
        // 验证密码
        const passwordValid = this.validatePassword(this.loginPassword, 'loginPasswordError');

        if (emailValid && passwordValid) {
            // 获取表单数据
            const loginData = {
                email: this.loginEmail.value.trim(),
                password: this.loginPassword.value,
                remember: document.getElementById('rememberMe').checked
            };

            // 模拟登录请求
            this.simulateLogin(loginData);
        }
    }

    // ==================== 处理注册 ====================
    handleRegister() {
        // 验证所有字段
        const nameValid = this.validateUsername();
        const emailValid = this.validateEmail(this.registerEmail, 'registerEmailError');
        const passwordValid = this.validatePassword(this.registerPassword, 'registerPasswordError');
        const matchValid = this.validatePasswordMatch();
        const termsAgreed = this.agreeTerms.checked;

        if (!termsAgreed) {
            alert('请同意服务条款和隐私政策');
            return;
        }

        if (nameValid && emailValid && passwordValid && matchValid) {
            // 获取表单数据
            const registerData = {
                name: this.registerName.value.trim(),
                email: this.registerEmail.value.trim(),
                password: this.registerPassword.value
            };

            // 模拟注册请求
            this.simulateRegister(registerData);
        }
    }

    // ==================== 模拟登录请求 ====================
    simulateLogin(data) {
        // 显示加载状态
        const submitBtn = this.loginFormElement.querySelector('.submit-btn');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = '登录中...';
        submitBtn.disabled = true;

        // 模拟网络请求延迟
        setTimeout(() => {
            console.log('登录数据:', data);
            
            // 保存到LocalStorage（实际项目中应保存token）
            localStorage.setItem('user', JSON.stringify({
                email: data.email,
                loginTime: new Date().toISOString()
            }));

            alert('登录成功！即将跳转到主页...');
            
            // 跳转到主页
            window.location.href = 'index.html';
        }, 1500);
    }

    // ==================== 模拟注册请求 ====================
    simulateRegister(data) {
        // 显示加载状态
        const submitBtn = this.registerFormElement.querySelector('.submit-btn');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = '注册中...';
        submitBtn.disabled = true;

        // 模拟网络请求延迟
        setTimeout(() => {
            console.log('注册数据:', data);
            
            // 保存到LocalStorage
            localStorage.setItem('user', JSON.stringify({
                name: data.name,
                email: data.email,
                registerTime: new Date().toISOString()
            }));

            alert('注册成功！即将跳转到主页...');
            
            // 跳转到主页
            window.location.href = 'index.html';
        }, 1500);
    }
}

// ==================== 初始化应用 ====================
document.addEventListener('DOMContentLoaded', () => {
    const authSystem = new AuthSystem();
    console.log('📷 摄影作品集登录系统已启动');
});

// ==================== 社交登录按钮事件 ====================
document.addEventListener('DOMContentLoaded', () => {
    const socialButtons = document.querySelectorAll('.social-btn');
    
    socialButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const provider = btn.classList.contains('social-google') ? 'Google' : 'GitHub';
            alert(`${provider} 登录功能需要配置OAuth，这是演示版本`);
        });
    });
});
