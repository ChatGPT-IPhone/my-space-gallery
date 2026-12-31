# 李铭苑的个人空间

没有服务器，照片和内容都存在这个仓库里，网页由 GitHub Pages 托管。

- 访问地址：https://chatgpt-iphone.github.io/my-space-gallery/
- 进站密码：`0123456789`（页面里只存 SHA-256 摘要）
- 管理员密码：`040527`
- 数据位置：`photos.json`（照片清单）、`ai.json`（AI 自定义对话）、`uploads/`（图片）

## 上传需要 GitHub 令牌

上传和删除通过 GitHub API 完成，所以需要在页面的“管理员设置 → GitHub 连接”里填一次令牌：

1. GitHub → Settings → Developer settings → Personal access tokens → **Fine-grained tokens** → Generate new token
2. Repository access 只选 `ChatGPT-IPhone/my-space-gallery`
3. Permissions → Repository permissions → **Contents: Read and write**
4. 复制令牌（`github_pat_...`），粘贴到网页里，点“保存并测试”

令牌只保存在你本机浏览器的 localStorage，不会提交到仓库。换设备要再填一次。

## 回收站

删除的照片在 `photos.json` 里打上 `deletedAt` 时间戳，30 分钟内可以在“回收站”撤回；超过 30 分钟由管理员打开页面时自动彻底删除（删除仓库里的图片文件）。
