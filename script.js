// 等待DOM完全加载后执行
document.addEventListener('DOMContentLoaded', function() {
    
    // ===== 移动端导航菜单功能 =====
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // 汉堡菜单点击事件 - 切换菜单显示/隐藏
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // 汉堡图标动画效果
            this.classList.toggle('active');
        });
    }

    // 点击导航链接后关闭移动菜单
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            if (hamburger) {
                hamburger.classList.remove('active');
            }
            
            // 移除所有活动状态
            navLinks.forEach(l => l.classList.remove('active'));
            // 添加当前链接的活动状态
            this.classList.add('active');
        });
    });

    // ===== 滚动时导航栏效果 =====
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // 向下滚动超过100px时添加阴影效果
        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        }
        
        lastScroll = currentScroll;
    });

    // ===== 作品集过滤功能 =====
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    // 为每个过滤按钮添加点击事件
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 获取点击的过滤类别
            const filterValue = this.getAttribute('data-filter');
            
            // 移除所有按钮的活动状态
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // 为当前按钮添加活动状态
            this.classList.add('active');
            
            // 过滤作品项
            galleryItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                
                // 如果选择"全部"或类别匹配，则显示该项
                if (filterValue === 'all' || filterValue === itemCategory) {
                    item.classList.remove('hide');
                    // 添加淡入动画
                    item.style.animation = 'fadeInUp 0.5s ease';
                } else {
                    // 隐藏不匹配的项
                    item.classList.add('hide');
                }
            });
        });
    });

    // ===== 图片懒加载功能 =====
    const images = document.querySelectorAll('img');
    
    // 创建Intersection Observer实例
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // 当图片进入视口时
            if (entry.isIntersecting) {
                const img = entry.target;
                // 加载图片
                img.classList.add('loaded');
                // 停止观察已加载的图片
                observer.unobserve(img);
            }
        });
    });

    // 观察所有图片
    images.forEach(img => {
        imageObserver.observe(img);
    });

    // ===== 滚动动画效果 =====
    const observerOptions = {
        threshold: 0.1,  // 元素10%可见时触发
        rootMargin: '0px 0px -50px 0px'  // 视口底部留50px边距
    };

    // 创建滚动动画观察器
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // 为进入视口的元素添加动画
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // 为需要动画的元素添加观察
    const animatedElements = document.querySelectorAll('.gallery-item, .about-content, .contact-form');
    animatedElements.forEach(el => {
        // 初始状态设置为不可见
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        // 开始观察
        scrollObserver.observe(el);
    });

    // ===== 表单提交处理 =====
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            // 阻止表单默认提交行为
            e.preventDefault();
            
            // 获取表单数据
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // 简单的表单验证
            if (name.trim() === '' || email.trim() === '' || message.trim() === '') {
                alert('请填写所有必填项！');
                return;
            }
            
            // 验证邮箱格式
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('请输入有效的邮箱地址！');
                return;
            }
            
            // 模拟表单提交成功
            alert('感谢您的留言！我会尽快回复您。');
            
            // 清空表单
            contactForm.reset();
            
            // 实际项目中，这里应该发送数据到服务器
            // 示例：
            // fetch('/api/contact', {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json',
            //     },
            //     body: JSON.stringify({ name, email, message })
            // })
            // .then(response => response.json())
            // .then(data => {
            //     alert('消息发送成功！');
            //     contactForm.reset();
            // })
            // .catch(error => {
            //     alert('发送失败，请稍后重试。');
            // });
        });
    }

    // ===== 平滑滚动到顶部按钮 =====
    // 创建返回顶部按钮
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '↑';
    scrollTopBtn.className = 'scroll-top-btn';
    scrollTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: var(--secondary-color, #3498db);
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 24px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    `;
    document.body.appendChild(scrollTopBtn);

    // 滚动时显示/隐藏返回顶部按钮
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollTopBtn.style.opacity = '1';
            scrollTopBtn.style.visibility = 'visible';
        } else {
            scrollTopBtn.style.opacity = '0';
            scrollTopBtn.style.visibility = 'hidden';
        }
    });

    // 点击返回顶部
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 按钮悬停效果
    scrollTopBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
        this.style.boxShadow = '0 6px 16px rgba(0,0,0,0.3)';
    });

    scrollTopBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
    });

    // ===== 作品图片点击放大功能 =====
    const galleryImages = document.querySelectorAll('.image-wrapper');
    
    galleryImages.forEach(wrapper => {
        wrapper.addEventListener('click', function() {
            const img = this.querySelector('img');
            const imgSrc = img.src;
            
            // 创建模态框显示大图
            const modal = document.createElement('div');
            modal.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0,0,0,0.9);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 9999;
                cursor: pointer;
                animation: fadeIn 0.3s ease;
            `;
            
            const modalImg = document.createElement('img');
            modalImg.src = imgSrc;
            modalImg.style.cssText = `
                max-width: 90%;
                max-height: 90%;
                object-fit: contain;
                border-radius: 10px;
                box-shadow: 0 0 50px rgba(255,255,255,0.2);
            `;
            
            modal.appendChild(modalImg);
            document.body.appendChild(modal);
            
            // 点击模态框关闭
            modal.addEventListener('click', function() {
                this.style.animation = 'fadeOut 0.3s ease';
                setTimeout(() => {
                    document.body.removeChild(modal);
                }, 300);
            });
        });
    });

    // 添加淡入淡出动画的CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
    `;
    document.head.appendChild(style);

    // ===== 控制台欢迎信息 =====
    console.log('%c欢迎访问我的作品集！', 'color: #3498db; font-size: 20px; font-weight: bold;');
    console.log('%c感谢您的关注 😊', 'color: #2c3e50; font-size: 14px;');
});
