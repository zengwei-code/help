# 曾雍权病情与求助说明网页

这是一个可直接发布到 GitHub Pages 的静态网页工程。页面制作时间为 2026年7月，用于公开说明曾雍权的病情、治疗经过、家庭困境、捐助方式和可核验证据。

## 文件结构

- `index.html`：网页主体
- `styles.css`：页面样式
- `script.js`：移动端菜单、资料筛选、图片预览
- `assets/images/`：公开展示图片、二维码和病情示意图
- `assets/images/evidence/`：已遮盖明显隐私信息的医疗资料图片
- `assets/docs/`：综合病情报告、病原微生物 tNGS、影像变化整理和 CT 疗效评估 PDF

## 本地预览

如果只是查看页面，可以直接双击 `index.html`。

也可以在当前目录启动本地服务：

```powershell
python -m http.server 8080
```

然后浏览器打开：

```text
http://localhost:8080
```

## 发布到 GitHub Pages

1. 新建 GitHub 仓库。
2. 上传本目录中未被 `.gitignore` 排除的文件。
3. 在仓库设置中打开 `Settings -> Pages`。
4. Source 选择 `Deploy from a branch`，分支选择 `main`，目录选择 `/root`。
5. 保存后等待 GitHub Pages 生成公开网址。

## 公开前检查

请务必人工检查以下内容：

- 微信支付收款码是否正确。
- 微信联系方式二维码是否正确。
- 水滴筹链接已过期，页面仅作为既往公开记录展示。
- `assets/images/evidence/` 下的医疗资料图片是否还残留身份证号、住院号、电话、二维码、条码等敏感信息。
- `assets/docs/` 下的 PDF 是否确认可以公开。
- 是否愿意公开患者姓名、照片、病情和捐款码。

原始资料文件夹和未打码文件默认被 `.gitignore` 排除，避免误传到公开仓库。
