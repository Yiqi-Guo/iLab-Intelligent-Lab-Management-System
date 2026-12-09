[中文](README.md) | [English](README_EN.md)

# iLab 智能实验室管理平台

iLab 是面向高校实验室场景的微信小程序，基于微信云开发实现账号管理、实验室与座位预约、设备查询、签到核销、报修维修以及运营统计。系统面向学生、教师、管理员和维护员四类角色，覆盖实验室使用的完整业务流程。

> 这是一个课程设计项目。演示账号、数据和云环境仅用于学习与展示，不应直接用于生产环境。

## 项目展示

<div align="center">
  <p><strong>供测试的 iLab 小程序二维码</strong></p>
  <img src="QRcode/ilab智能实验室管理平台小程序.jpg" alt="iLab 供测试的小程序二维码" width="240">
</div>

若二维码对应的云环境或小程序已失效，请参考下方部署步骤重新部署。

### Presentation 视频

演示视频可以直接放在仓库根目录并命名为 `presentation.mp4`，仓库中存在该文件后即可使用：

<div align="center">
  <video src="presentation.mp4" controls width="720">
    您的浏览器不支持 HTML5 视频。请查看 <a href="presentation.mp4">presentation.mp4</a>。
  </video>
</div>

也可以把视频上传到公开视频平台后，将上方源码或链接替换为平台提供的嵌入地址。

## 核心功能

### 账号与个人信息
- 账号密码登录、微信登录绑定、注册、密码重置
- 头像上传与个人资料维护
- 用户状态及黑名单校验

### 实验室预约与签到
- 查询实验楼、实验室和设备信息
- 教师预约整间实验室，学生预约座位
- 查看预约记录、取消预约及到期状态更新
- 扫码查询设备，并完成预约签到核销

### 管理端
- 新增、修改、删除和查询用户
- 管理黑名单
- 查看实验室预约、用户与维修相关统计
- 以柱状图、饼图展示教师/学生使用时长及报修数据

### 报修与维修
- 用户提交报修并上传或选择相关信息
-维护员查看待维修任务并智能推荐处理对象
- 维修认领、状态流转、维修完成与维修记录查询

## 角色

| 角色 | 主要能力 |
| --- | --- |
| 学生 | 注册登录、座位预约、设备查询、签到、报修 |
| 教师 | 登录、整间实验室预约、设备查询、签到、报修 |
| 管理员 | 用户与黑名单管理、预约和维修统计 |
| 维护员 | 接收报修、认领维修、更新状态、查看维修记录 |

## 技术栈

- 微信小程序原生：WXML / WXSS / JavaScript
- 微信云开发：云函数、云数据库、云存储、定时触发器
- Vant Weapp 1.10.2
- ECharts for Weixin 2.0.0
- Node.js + `wx-server-sdk`

## 项目结构

```text
iLab/
├── miniprogram/             # 小程序前端
│   ├── pages/               # 登录、用户、管理员、维护员页面
│   ├── components/          # 业务组件
│   ├── ec-canvas/           # ECharts Canvas 组件
│   └── miniprogram_npm/     # 已构建的 Vant Weapp 依赖
├── cloudfunctions/          # 微信云函数
│   ├── bindwx/              # 微信 OpenID 与头像绑定
│   ├── checkIn/             # 签到核销
│   ├── reservation/         # 序位与整间预约、取消
│   ├── reportRepair/        # 提交报修
│   ├── repair/              # 维修状态与完成
│   ├── timer/               # 定时更新预约状态
│   └── userManage/          # 用户与黑名单管理
├── QRcode/                  # 小程序演示二维码
├── project.config.json      # 微信开发者工具项目配置
└── uploadCloudFunction.bat  # 本地云函数部署脚本示例
```

## 云数据库

项目主要使用以下集合：

| 集合名 | 用途 |
| --- | --- |
| `users` | 用户账号、角色、个人资料与微信绑定 |
| `building` | 实验楼 |
| `lab` | 实验室信息 |
| `blacklist` | 用户黑名单 |
| `maintainer` | 维护员信息 |
| `reservation_s` | 学生座位预约 |
| `reservation_t` | 教师整间预约 |
| `repairRecord` | 报修与维修记录 |

部署时需要在云开发控制台创建对应集合，并按原始演示数据导入所需文档。数据库字段、权限和索引应根据实际业务重新设计。

## 本地运行

1. 安装并登录[微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)。
2. 在微信公众平台创建小程序并开通微信云开发。
3. 使用微信开发者工具导入本仓库根目录。
4. 在 `project.config.json` 中将占位值修改为自己的信息：
   - `appid`：填入微信公众平台中的小程序 AppID，替换 `wxYOUR_APPID`
   - `projectname`：可填写自己的本地项目名称
5. 在云开发控制台创建环境，并在 `miniprogram/app.js` 中按需设置环境 ID：

   ```js
   wx.cloud.init({
     env: 'your-cloud-env-id',
     traceUser: true,
   });
   ```

6. 将 `miniprogram/envList.js` 中的 `YOUR_CLOUD_ENV_ID` 替换为实际云环境 ID。
7. 在云存储中上传 `男老师头像.png`、`学生头像.png`、`维护员头像.png`、`硬件.png` 和 `软件故障.png`，并将以下文件中的占位符替换为你的实际环境 ID 和存储桶 ID：
   - `cloudfunctions/userManage/createUser/index.js`
   - `cloudfunctions/reportRepair/submit/index.js`
   - 占位格式：`cloud://YOUR_CLOUD_ENV_ID.YOUR_STORAGE_BUCKET_ID/icon/文件名.png`
8. 右键上传并部署 `cloudfunctions/` 下的云函数。
9. 在云开发控制台创建所需数据库集合。
10. 在微信开发者工具中构建 npm，并确认 Vant Weapp 已使用 `miniprogram/package.json` 安装。

部分云函数目录包含本地子模块入口；上传时应以各顶层云函数目录（如 `reservation`、`repair`、`userManage`）为单位部署，不要只上传内部子目录。

## 演示账号

以下账号来自原课程设计演示数据，仅供本地演示或课程复现：

| 角色 | 账号 | 密码 |
| --- | --- | --- |
| 教师 | `120101` | `123` |
| 学生 | `2015040631` | `123` |
| 管理员 | `14701` | `123` |
| 维护员 | `1728000` | `123` |

公开仓库中不应保留真实账号、密码或生产数据。正式部署前请重置演示账号，并使用安全的认证和密码存储方案。

## 安全与已知限制

- 当前登录逻辑和演示数据包含明文密码，不能直接用于生产环境。
- 部分页面直接读取云数据库，应根据用户角色配置集合权限规则。
- `project.config.json` 中可能包含小程序 AppID；部署前请确认项目配置不泄露无关私密信息。
- `uploadCloudFunction.bat` 中的本地路径、云环境和 CLI 路径仅为开发历史，不应直接运行。
- 定时更新由云函数和定时触发器实现，部署时需在云控制台配置触发器。
- 项目使用的微信开发者工具及基础库版本为课程开发期版本，实际兼容性以当前微信开发者工具为准。

## 推荐改进

- 密码哈希、身份认证、角色权限和云数据库安全规则
- 云函数参数校验与统一错误处理
- 预约并发冲突、事务和幂等性处理
- 数据迁移脚本和自动化测试
- 截图、演示视频和可复现的初始化数据

## 作者与来源

上海理工大学《程序设计应用》课程设计作品。
