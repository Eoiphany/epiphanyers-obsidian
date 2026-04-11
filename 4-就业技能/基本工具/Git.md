---
date: 2026-04-09
---


Git 是版本控制的必要工具，尤其对于程序员来说，我们每天要进行大量的代码编写，

> [!note] Git 术语
> 1. PR 是合并请求(Pull Request),是 Git 平台（如 GitHub / GitLab / Bitbucket）里的一个协作机制，用来把你的代码经过代码评审，请求别人把你的改动合并到主分支。
> 2. 仓库分为工作区，暂存区，本地仓库和远程仓库，使用 `git init` 命令创建本地仓库，使用 `git clone` 命令从远程复制仓库，工作区就是写代码的编辑区，暂存区使用 `git add` 命令添加，本地仓库使用 `git commit` 提交，远程仓库使用 `git push` 推送。 
> 3. 工作区是你修改和编辑代码的编辑器 IDE，如 vscode，pycharm 等。
> 4. 暂存区是一个中转站，存放准备提交的代码，修改不能直接提交，必须先使用 `git add` 命令把工作区代码放到暂存区。
> 5. 提交就是把当前在本地修改后的文件先备份成版本快照，准备推送到远程仓库，使用 `git commit` 命令把暂存区代码进行版本快照备份。
> 6. HEAD 为当前分支的最新 commit 的指针，用于让 Git 知道你现在在哪个版本。
> 7. 由于正常的生产中是需要多人协同开发的，故需要各自有属于自己的提交分支，分支就是指向某个 commit 的“可移动指针”，使用 `git branch` 查看所有分支，使用 `git switch -c name` 创建并切换分支，即移动 HEAD。
> 8. 注意，分支可以 push，因为 push 同步的是“分支引用”；commit 不能直接当分支 push，因为它只是一个固定历史点。commit 是一个点，branch 是一条线。push 推的是线，不是点。
> 9. 远程仓库（Remote）是存在服务器上的仓库，默认名字是 origin，其表示远程仓库地址别名，使用 `git remote -v` 显示远程仓库地址配置，即本地仓库连接了哪些远程仓库地址。本地仓库的分支到了远程仓库就变成了远程仓库名字斜杠本地仓库分支，如本地 `main` -> `origin/main`。
> 10. push（推送）是把本地仓库 commit 上传到远程仓库，使用 `git push`
> 11. 仓库名称指的是远程平台（GitHub / GitLab 等）上的仓库名字，远程存储库名称是在本地 Git 中给远程仓库起的别名，如 `git remote add origin https://github.com/user/my-project.git` 中，网址就是仓库名称，`origin` 就是远程存储库名称。
> 12. merge（合并）是把两个分支的代码合在一起，使用 `git merge dev`，只合并本地分支
> 13. pull（拉取）是把远程仓库最新代码拉到本地仓库，使用 `git pull`，相当于自动把远程分支合并到本地分支。
> 14. vscode 中源代码管理面板里，Git 文件状态的首字母缩写有几种：
> 	1. **U (Untracked)**：**未跟踪**。通常是新建的文件，Git 还没认识它，需要 `git add` 放入暂存区
> 	2. **A (Added)**：**已暂存**。刚刚 `git add` 过的文件已经放进暂存区了，但是放入暂存区不等于 commit，需要使用 commit 进行提交
> 	3. **M (Modified)**：**已修改**。文件内容变了，但还没 `git add` 
> 	4. **! (Ignored)**：**被忽略**。被写进 `.gitignore` 里的文件


> [!note]+ 注意
> 我在本地的 ghostty 下载了 lazygit，更好的方便 obsidian 的 git 提交与推送操作。提交时 `<a-enter>` 和 `<c-s>` 的操作指的是按 Alt+Enter 或按 Ctrl+S 就会提交这次 commit。
> 



> [!example] Git 基操命令

```bash
# 克隆远程仓库
git clone repo_URL
# 在命令行中切换到当前目录
git init
# 取消暂存刚刚commit的特定某个文件
git restore --staged filepath 
# 将文件加入暂存区
git add filepath

```
