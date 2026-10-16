# DataStructure
- 用途：对号进行批量整理，配二人组，获得全号库各种拟合评分。
- 下载方法：群文件下载 Data_Structure4.0_preview2.zip（**注意版本**）
## 使用方法
首先打开config.json，根据需要做出相应修改。
![](QQ20260414-161227.png)
接下来将你的测号器文件**（无xp xd，utf-8编码）**放入input文件夹下，运行all_new.exe即可。  
其它子程序命令可参照与all.exe同目录下 readme.md，为方便起见给出内含的子程序以及用途。  
??? info "子程序及用途"
    SP1/SP2 用途同 SP 部分，但此SP1能测试普单，SP2能测试ptt（即经过一次加成后可能达到的最高评分）
    SP_fast 多线程SP。
    two_FC/two_WC/two_RH 三种类型二人组组合计算（粗筛）。
    two_FFC等 粗糙的三人组组合计算。
    sort 按某一列分数进行排序
    duplicate 去重（比如二人组 a+b 和 b+a）
    move 文件复制
    get 获取组合
    get_abcp 对二人组进行神经网络评分（整合get结果进abcp）
基本使用流程是将**不带xp xd且编码为utf-8**的文件放入input文件夹下，然后运行all.exe，二人组输出在abcp，单号相关输出在file，技能榜相关在out  
详细使用流程和读数也请参阅readme.md（建议阅读“详细使用流程”部分，程序接口详解部分如不使用可略过）。  
# abcp5
- 用途：对二人组cqp进行模型预估评分。
- 下载方法：含在 DataStructure4.0_preview2中，在目录abcp5下
## 使用方法
使用方法为在命令行 `./abcp.exe model3.onnx input.txt scale.txt [线程数] (阈值)`，其中input.txt可以改成自己的输入文件名，线程数必须有，阈值可以不输入（默认为0）。  
等待其运行完后其会生成 result.txt，若想对其进行排序以及生成去除前面分数的 result_without_score.txt 可以直接运行 result_process.exe（在 DS 中会自动运行）  
## 常见问题
- **Q：组合数不对，有漏号（请特别注意这个问题，即如果运行日志中组数和input组数不对就会有这个问题，而其可能被排序掩盖问题）**
- A：ds版本不对，旧版本有bug。
## 读数
对一个二人组和其评分，如 `4758.71 爱13358052689149@abruce+祈00505662462088@abruce`，其代表这个二人组被模型预测为 cqp47.59\
