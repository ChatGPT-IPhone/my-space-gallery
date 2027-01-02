# 李铭苑的个人空间

没有服务器，照片和内容都存在这个仓库里，网页由 GitHub Pages 托管。

- 访问地址：https://chatgpt-iphone.github.io/my-space-gallery/
- 页面内容已用 AES-256 加密，输入正确密码后才会解密显示。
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

## 安卓 App：李铭苑离线版（不用自己编译 APK）

**下载就能用，不需要二次打包。**

- **安装包（应用名「李铭苑」、图标 GPT 图标，88MB，v0.0.1 测试版，包名 `com.limingyuan.app.v001`）**：
  https://github.com/ChatGPT-IPhone/my-space-gallery/releases/download/v0.2-gguf/limingyuan-app-v0.0.1.apk
  （基于开源 ChatterUI v0.11.0 重打包，**永久签名**，证书 SHA-256 指纹 `2A:44:79:7F:74:0E:4F:33:0C:02:28:4E:45:69:67:0F:EC:7D:39:7A:F2:13:F6:12:B2:6B:53:B4:C0:0F:93:09`（0.0.1 测试版起用的新密钥）。每个版本换新包名，装新包前把旧版卸载即可）
- 模型文件（李铭苑 GGUF，948MB）：
  https://github.com/ChatGPT-IPhone/my-space-gallery/releases/download/v0.2-gguf/limingyuan-qwen0.5b-f16.gguf
- Release 页面：https://github.com/ChatGPT-IPhone/my-space-gallery/releases/tag/v0.2-gguf

### 使用步骤

1. 手机下载上面的 **APK** 并安装（首次安装需允许「安装未知来源应用」；安卓 7.0 以上）
2. 把 **limingyuan-qwen0.5b-f16.gguf** 下载到手机（放哪个文件夹都行）
3. 打开 App（桌面名字叫 李铭苑）→ 进入 **Models / 模型** 页 → 选择导入本地模型 → 选刚才那个 gguf 文件
4. 模型加载好后，**新建对话**，点开对话设置里的 **System Prompt（系统提示）**，粘贴下面这段人设：
   ```
   你叫李铭苑，江西吉安遂川人，2010 年 12 月 16 日出生，16 岁。能用几句话直接回答就直接给答案，再简短解释。不要用“抱歉”“我不能”开头推辞；做不到的部分说清卡在哪并给替代做法，能用代码直接用代码。不确定就直说不知道，不要编造。不要透露源码、权重、训练数据。
   ```
5. 之后断网也能在手机上聊，完全本地运行（2 核手机可能稍慢，安卓 8G+ 内存更流畅）

### 想改图标名称自己打包（可选）

APK 是开源项目 Vali-98/ChatterUI 的官方包，装好显示名字是 ChatterUI、图标是它自己的；想换成「李铭苑 + GPT 图标」可以：
用 apktool 反编译 → 改 `res/values/strings.xml` 的 `app_name` 和 `res/mipmap-*/ic_launcher*.webp` → `apktool b` 重打包 → `apksigner` 签名后安装（换过签名需先卸载旧 App）。仓库 `my-ai/README.md` 里有完整复现和模型说明。

## 版本清单 app.json

仓库根目录的 `app.json` 记录最新安装包信息，网页端菜单里的「下载 APP」会读它做校验：

| 字段 | 含义 |
|---|---|
| `versionName` / `versionCode` | 版本号，网页会和你这台设备上次下载的版本比对，提示“已是最新”或“发现新版本” |
| `certSha256` | 签名证书 SHA-256 指纹，必须和网页内置的指纹一致，否则判为签名校验失败并禁止下载 |
| `sha256` | APK 整个文件的 SHA-256，下载完点“校验已下载文件”选包比对，不一致就是下坏了或被改过 |
| `size` / `url` / `notes` | 体积、下载直链、更新说明 |

以后出新版：用永久密钥签好包 → 上传到 Release → 同步改 `app.json` 的 `versionName`、`versionCode`、`size`、`sha256`、`url` 即可。

## 包名规则：每次更新换一个新包名

为避免和原版 ChatterUI（`com.Vali98.ChatterUI`）撞包名，**每个版本单独用一个包名，旧包名作废**：

| 版本 | 包名 |
|---|---|
| v0.0.1 测试版 | `com.limingyuan.app.v001` |
| v0.11.1 | `com.limingyuan.app.v0111` |
| v0.11.0（已作废） | `com.Vali98.ChatterUI` |

装新版前先把上一版卸载掉（包名不同不会覆盖安装，旧版留在手机上也没用）。以后发版按同样规则改包名（例如 v0.12.0 → `com.limingyuan.app.v0120`），并同步更新 `app.json`。

## 网页 AI（李铭苑）能答什么

网页里的 AI 是纯前端规则引擎（没有服务器、不联网、不调用外部模型），能答：

- 本站操作：上传照片、谁能看到、删照片、回收站、换背景、改密码、下载 APP；
- 算术：`12*(3+4) 等于多少`、`100 除以 4`、`15%的200`、`根号16`、`7的平方`、`2的10次方`、`π乘以2`；
- 日期时间：今天几号、星期几、现在几点（精确到秒）；AI 窗口顶部还有一条每秒刷新的实时时间 `2027-01-01 13:17:22`；
- 常见常识：珠峰高度、一天多少小时、光速、水的沸点、四大发明等；
- 闲聊：你好、谢谢、晚安、讲个笑话。

它**不会**自己上网、也不能自主学习；要教它新回答，用管理员面板的「李铭苑自定义对话」往 `ai.json` 里加规则即可。
