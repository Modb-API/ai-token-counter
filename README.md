# Token 分词与费用计算器 · Offline token counter

切换两种 BPE 编码，查看文本的 Token ID、字节数与预估输入费用。

[打开工具](https://modb-api.github.io/ai-token-counter/) · [English](README.en.md) · [ModbAPI 模型和价格](https://modbapi.com/zh/?utm_source=github&utm_medium=referral&utm_campaign=ai-token-counter&utm_content=readme)

## 示例

Hello world 使用 cl100k_base 得到 2 个 Token。若每百万输入 Token 为 2 美元，重复 1,000 次的输入费用为 0.004 美元。

## 使用方法

计算范围只含输入文本。角色包装、图片、缓存折扣及输出另计。编码应按实际模型指定；文本先在本地分词，最多 20,000 个字符。

下载仓库，直接打开 `index.html`，无需安装依赖或填写密钥。本地计算，输入内容不会上传。

## 配套资源

[模型指南](https://modb-api.github.io/ai-model-guide/) · [GPT 兼容接口：Chat Completions 与 Responses 怎么迁移？](https://modb-api.github.io/ai-model-guide/guide-gpt-protocols.html) · [gpt-6.2-sol](https://modb-api.github.io/ai-model-guide/gpt-6.2-sol.html) · [gpt-6.3-astra](https://modb-api.github.io/ai-model-guide/gpt-6.3-astra.html) · [AI API · 成本计算器](https://modb-api.github.io/ai-api-cost-calculator/) · [上下文余量计算器](https://modb-api.github.io/ai-context-calculator/)

BPE: [gpt-tokenizer 3.4.0](https://github.com/niieani/gpt-tokenizer) · [MIT license](LICENSE-tokenizer.txt)
