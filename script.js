document.addEventListener('DOMContentLoaded', () => {
    const inputText = document.getElementById('inputText');
    const translateBtn = document.getElementById('translateBtn');
    const translatePageBtn = document.getElementById('translatePageBtn');
    const translatedText = document.getElementById('translatedText');
    const copyBtn = document.getElementById('copyBtn');

    // 翻译文本功能
    translateBtn.addEventListener('click', async () => {
        const text = inputText.value.trim();
        if (!text) {
            alert('请输入英文文本或粘贴网页URL');
            return;
        }

        try {
            // 模拟翻译API调用（实际项目中替换为真实API）
            const translated = await mockTranslate(text);
            translatedText.textContent = translated;

            // 保存翻译历史到localStorage
            saveTranslationHistory(text, translated);
        } catch (error) {
            console.error('翻译失败:', error);
            alert('翻译失败，请重试');
        }
    });

    // 翻译当前网页功能
    translatePageBtn.addEventListener('click', async () => {
        try {
            // 获取当前网页的HTML内容
            const pageContent = document.documentElement.outerHTML;
            // 模拟翻译API调用（实际项目中替换为真实API）
            const translated = await mockTranslate(pageContent);
            translatedText.textContent = translated;

            // 保存翻译历史到localStorage
            saveTranslationHistory('当前网页', translated);
        } catch (error) {
            console.error('翻译失败:', error);
            alert('翻译失败，请重试');
        }
    });

    // 复制功能
    copyBtn.addEventListener('click', () => {
        const text = translatedText.textContent;
        if (!text) {
            alert('没有可复制的内容');
            return;
        }

        navigator.clipboard.writeText(text)
            .then(() => alert('复制成功'))
            .catch(() => alert('复制失败'));
    });

    // 模拟翻译API
    function mockTranslate(text) {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(`这是模拟翻译结果: ${text}`);
            }, 500);
        });
    }

    // 保存翻译历史
    function saveTranslationHistory(original, translated) {
        const history = JSON.parse(localStorage.getItem('translationHistory') || '[]');
        history.push({ original, translated, timestamp: new Date().toISOString() });
        localStorage.setItem('translationHistory', JSON.stringify(history));
    }
});