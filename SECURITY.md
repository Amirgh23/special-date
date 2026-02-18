# 🔒 سیاست امنیتی

## نسخه‌های پشتیبانی شده

ما به طور فعال از نسخه‌های زیر پشتیبانی امنیتی ارائه می‌دهیم:

| نسخه | پشتیبانی |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |
| < 1.0   | :x:                |

## گزارش آسیب‌پذیری

امنیت کاربران ما بسیار مهم است. اگر آسیب‌پذیری امنیتی پیدا کردید، لطفاً به صورت مسئولانه آن را گزارش دهید.

### چگونه گزارش کنیم؟

**لطفاً آسیب‌پذیری‌های امنیتی را به صورت عمومی در GitHub Issues گزارش نکنید.**

به جای آن:

1. **ایمیل بزنید:** [security@example.com](mailto:security@example.com)
2. **موضوع:** "Security Vulnerability in jalali-date-picker"
3. **شامل شود:**
   - توضیح دقیق آسیب‌پذیری
   - مراحل بازتولید
   - نسخه‌های تحت تأثیر
   - تأثیر احتمالی
   - راه‌حل پیشنهادی (در صورت وجود)

### زمان پاسخ

- **تأیید دریافت:** ظرف 24 ساعت
- **ارزیابی اولیه:** ظرف 48 ساعت
- **رفع مشکل:** بسته به شدت، 1-7 روز

### فرآیند رسیدگی

1. **دریافت گزارش:** تیم امنیتی گزارش را دریافت و بررسی می‌کند
2. **تأیید:** آسیب‌پذیری تأیید و اولویت‌بندی می‌شود
3. **رفع:** patch امنیتی توسعه داده می‌شود
4. **تست:** patch به طور کامل تست می‌شود
5. **انتشار:** نسخه جدید منتشر می‌شود
6. **اطلاع‌رسانی:** کاربران از طریق:
   - GitHub Security Advisory
   - Release notes
   - Email (برای گزارش‌دهنده)

## سیاست افشای مسئولانه

ما از افشای مسئولانه پشتیبانی می‌کنیم:

- **90 روز:** زمان استاندارد برای رفع آسیب‌پذیری
- **تشکر عمومی:** نام گزارش‌دهنده (با اجازه) در release notes
- **Credit:** اعتبار کامل به گزارش‌دهنده

## انواع آسیب‌پذیری

### شدت بالا 🔴

- Remote Code Execution (RCE)
- SQL Injection
- Cross-Site Scripting (XSS)
- Authentication Bypass
- Privilege Escalation

### شدت متوسط 🟡

- Cross-Site Request Forgery (CSRF)
- Information Disclosure
- Denial of Service (DoS)
- Insecure Direct Object References

### شدت پایین 🟢

- Missing Security Headers
- Verbose Error Messages
- Outdated Dependencies

## بهترین شیوه‌های امنیتی

### برای توسعه‌دهندگان

1. **Input Validation**
   ```typescript
   // همیشه ورودی را اعتبارسنجی کنید
   if (!isValidDate(input)) {
     throw new Error('Invalid date');
   }
   ```

2. **Output Encoding**
   ```typescript
   // از XSS جلوگیری کنید
   const sanitized = DOMPurify.sanitize(userInput);
   ```

3. **Secure Dependencies**
   ```bash
   # به طور منظم وابستگی‌ها را به‌روز کنید
   npm audit
   npm update
   ```

4. **Environment Variables**
   ```typescript
   // هرگز اطلاعات حساس را hard-code نکنید
   const apiKey = process.env.API_KEY;
   ```

### برای کاربران

1. **به‌روزرسانی منظم**
   ```bash
   npm update jalali-date-picker
   ```

2. **بررسی وابستگی‌ها**
   ```bash
   npm audit
   ```

3. **استفاده از HTTPS**
   - همیشه از HTTPS استفاده کنید
   - Certificate را بررسی کنید

4. **Content Security Policy**
   ```html
   <meta http-equiv="Content-Security-Policy" 
         content="default-src 'self'">
   ```

## چک‌لیست امنیتی

### قبل از استفاده

- [ ] نسخه آخر را نصب کنید
- [ ] وابستگی‌ها را بررسی کنید
- [ ] مستندات امنیتی را بخوانید

### در حین توسعه

- [ ] Input validation را پیاده‌سازی کنید
- [ ] از XSS محافظت کنید
- [ ] CSRF token استفاده کنید
- [ ] Secure headers تنظیم کنید

### قبل از production

- [ ] Security audit انجام دهید
- [ ] Penetration testing
- [ ] Code review
- [ ] Dependency check

## ابزارهای امنیتی

### Automated Scanning

```bash
# npm audit
npm audit

# Snyk
npx snyk test

# OWASP Dependency Check
dependency-check --project jalali-date-picker
```

### Manual Testing

- Burp Suite
- OWASP ZAP
- Postman

## گزارش‌های امنیتی قبلی

هیچ آسیب‌پذیری امنیتی تا کنون گزارش نشده است.

## تماس

- **Email امنیتی:** [security@example.com](mailto:security@example.com)
- **PGP Key:** [دانلود کلید عمومی](https://example.com/pgp-key.asc)
- **GitHub Security:** [Security Advisories](https://github.com/username/date-ng-jalali/security/advisories)

## منابع

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [CWE Top 25](https://cwe.mitre.org/top25/)
- [Angular Security Guide](https://angular.io/guide/security)
- [npm Security Best Practices](https://docs.npmjs.com/packages-and-modules/securing-your-code)

## تشکر

از تمام افرادی که به بهبود امنیت این پروژه کمک کرده‌اند، تشکر می‌کنیم:

- (لیست گزارش‌دهندگان آسیب‌پذیری)

---

**آخرین به‌روزرسانی:** 2026-02-18

**نسخه سیاست:** 1.0
