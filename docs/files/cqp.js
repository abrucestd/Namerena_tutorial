"use strict";
require("events").setMaxListeners(100000);
const process = require("process");
const fs = require("fs");
const path = require("path");
const readline = require("readline");
const md5_module = require("./md5.js");

const args = process.argv.slice(2);
const file_path = args[3];
const team_size = Number(args[0]);
const output_file_path = args[4];
const acc = Number(args[1]);
const sieve = Number(args[2]);
const sieve_screen = Number(args[5]);

const file_content = fs.readFileSync(file_path, "utf-8");
const lines = file_content.split("\n");

const results = [];
var verbose = true;
if (args.includes("--silent") || args.includes("-s")) {
    verbose = false;
}

if (!fs.existsSync(file_path)) {
    console.log("工具错误，请与开发者联系。错误信息: 输入文件不存在");
    process.exit(0);
}

async function main() {
    var target;
    if (team_size == 1) {
        target = [
'0000006NTVJWbvH@aaa',
'00000000MOYffOK@aaa',
'0000001p5tE2pMs@aaa',
'00000052qRHvFoy@aaa',
'涵虚不等式 PFVKEUPBU@TigerStar',
'虚空托腮 IVHEWTNEA@TigerStar',
'豹山惟助 PFOQXFYL@TigerStar',
'十六夜咲夜 imIuZYJk@Squall',
'𝞮𝞯𝞻𝞸𝞰𝞮𝞸𝞳@昀澤',
'爱丽丝·玛格特洛依德 G26FRAL0@Squall',
'<αβ>-02pjt42k@ReturnVoid',
'虚境-4xtrv36e@涵虚',
'Momomomo #YAORzaY@Arcadia',
'CtC7gL9JNpvNpOl@新纪元',
'睦 laqkDvDuCZ@🥒',
'Yuuki_tomosane rrMCskOAUx@🥒',
'天依 \'i[8S`Aw@LuoTianyi',
'Squall 啹嘒髫@名字竞技场',
'candle 蜍緞補@名字竞技场',
'milkΙлЯωΦПΞΣъЭ@lzk',
'Limit1-608000844Lillia@shadowT',
'冷霞洞.鸣湘榔狞@四象柯',
'Imperio #IZIYGpKZ@Shabby_fish',
'黄陆汹聊级神秘战巡舰@巡洋舰',
'CL.IRLCKBPEG@巡洋舰',
'Wynne JMSBOHVXRGSA@nan',
'浅间司 9swptcQWL@candle',
'JFFOyHAVyts6@Afterglow',
'J"*)uEx@Hell',
'OBMi-La@Hell',
'Istar-325438679405@Mithril',
'白鸟 EwCcwQTFP@锦依卫',
'溯桤蛥赢，加一昏@爱',
'鑺掕悂 R9feo6cEJ4Aj@芒萁',
'Seben OOjTXWQTFFEB@橙红耀阳'
];
    } else if (team_size == 2) {
        target = [
'luogu.com.cn/paste/q9h8sdzk@Shabby_fish+Riddikulus Cft~F`gf@Shabby_fish',
'Accio #LD5MtqO8@Shabby_fish+Therefore #acwRLW7RO@Shabby_fish',
'<ζε>-6kumvoe2@ReturnVoid+<γν>-e5m3usa8@ReturnVoid',
'aaa 5.gf\'#2@shadowT+yyy 1d\'^y]U@shadowT',
'前尘如梦 UYGMHRNX@LuoTianyi+ilem ?MJxj&<^@LuoTianyi',
'力气 30#zxQ4y6@仙蛊屋+挽澜 0#lbmWrL@仙蛊屋',
'<ζε>-fhepgq2n@ReturnVoid+<δγ>-2y8tkiju@ReturnVoid',
'0000001k0cMp9JI@aaa+0000001DuKtKYYr@aaa',
'如月澪 $0498yNuN@爱+糍粑姐 #06fJFRN2@爱',
'1^GNC.%F@Hell+1f67~3l}@Hell',
'Hiyajo_Maho #CXdZDxIQRV@🥒+Kiriyama_tadasuke cklwbHDpkk@🥒',
'Red OT<{f2=v}67w@流浪冒险者+Tirn y_[yNJ#jq\"9r@流浪冒险者',
'↩️↖️↗️↕️↪️↕️↕️↘️↔️↩️⤴️➡️@新纪元+7oV3mo4L5qzjgla@新纪元',
'feapkHz9fVeYUl9@XJ联队+OqQokGheNbpvy9D@XJ联队',
'秋菊 mcrP7gX?shadow@魔+伊甸 en5QiIQ?shadow@魔',
'のちべりぐぜん@新纪元+⑨-MXgoCOds6Glu@新纪元',
'氯化钠 8UJMGcZ@fx+冬村四织 #0864333336683@fx',
'Obsession #EYNIZRX@Unbound+冥府默客 789572444596@Unbound',
'七七 #EUEMIGPI@暗黑突击+青木丽华 #IGZMGWUI@暗黑突击',
'铃瑚-MMZDNGCIZAOS3P0@Squall+Christian COLEMAN 9.374143947365375@Squall',
'10l-DYWg@Hell+1asw5mAp@Hell',
'睡得正香，脚抽筋了 #00HNv3SH@爱+防昏睡·用兽王 #08lXHKNL@爱',
'愞㢯老海@昀澤+碧歧砚杭@昀澤',
'nXAsBGsjpc8t@Afterglow+三气归来 fg7puGTD2raj@Afterglow',
'神谷紫苑 #EUKSOXAA@暗黑突击+吸血魔兽 #OPZDENED@暗黑突击',
'湖心 ASOQHHFWL@TigerStar+虚空托腮 IALPCNAIA@TigerStar',
'𝛝𝟖𝛌𝟑𝛒𝛙𝛙@昀澤+𝚭𝚯𝚰𝟗𝚽𝟓𝚹𝚮@昀澤',
'虚空咦 aubHluOMPElA@芒萁+《宋正攘疾》@芒萁',
'Pray kxtsMobhMzey@橙红耀阳+Seben CCyDvA3QjbHf@橙红耀阳',
'=8AAh72hQ1DWwaZ@XJ联队+7eDAtZbnBN5R31>@XJ联队',
'末otW7sfqOze@807139+末AFavv2iUUA@807139',
'锋利Ⅴ EGZPVQMY@TigerStar+雾山惟助 BAAOVADZ@TigerStar',
'灀瑈篆狓鵃@四象柯+冷酷.僵直 cVh|1;Rl@四象柯',
'0000000RsY6L2Wn@aaa+0000005dj3ealJd@aaa',
'Wakaba_mutsumi #WDmikbTndr@🥒+豹邻跑恒 #ytRNzqQCmO@🥒',
'凿险hYHZhGJqD@candle+权计WN13vmJnn@candle',
'0000003FzAO7HhL@aaa+0000004zsX0ITJH@aaa',
'孤鸿-搀蝯侯碿@涵虚+星垂-谒籛珇曜@涵虚',
'時の魔法 #JOmFlppbzv@🥒+Kuouji_alice RQjZVeBMVC@🥒',
'潮汐-糖藷愠颏@涵虚+风驰-xtxxgwcb@涵虚',
'三日月羽奈 #XWJPVQOQT@无惨+三日月羽奈 BZz4K63@无惨'
        ];
    } else if (team_size == 3) {
        target = [
'SHAPE-OF-RELX-apLidvQzkr@🥒+Tachibana_akira #BydbIMidbs@🥒+Mutsumi AvPyNrGZfR@🥒',
'syVS:et@Hell+\'Yz|AS}@Hell+1t9R-b$r@Hell',
'luogu.com.cn/paste/q9h8sdzk@Shabby_fish+Accio #LD5MtqO8@Shabby_fish+Tik_Tok #IBxWzGZtr@Shabby_fish',
'Yooh #896695860594@新纪元+aGIu6296EcGwMyG@新纪元+CtC7gL9JNpvNpOl@新纪元',
'opWS>O76kKbeyzp@XJ联队+YDdu22=GZbcQt=2@XJ联队+gaDUGvcLjf3adAl@XJ联队',
'冥河 WyO8MUZPPtKH@Afterglow+光 jKLA6V5mirfs@Afterglow+夏 rgPbhssrqs91@Afterglow',
'湖心 SHVPEMAPV@TigerStar+涵伯发威 TGDPANBQM@TigerStar+涵虚不等式 PFVKEUPBU@TigerStar',
'時の魔法 #JOmFlppbzv@🥒+Kuouji_alice RQjZVeBMVC@🥒+Arcueid LfsxCJYLuj@🥒',
'灀瑈篆狓鵃@四象柯+冷酷.僵直 cVh|1;Rl@四象柯+圣秩霜.致棠诽岩@四象柯',
'Wakaba_mutsumi #WDmikbTndr@🥒+豹邻跑恒 #ytRNzqQCmO@🥒+ウミユリ海底譚 #wLobCqaKmO@🥒',
'乱舞J1X2AVzVU@candle+权计WN13vmJnn@candle+Rin Xox608djA@candle',
'F=mω²r #XSmVDrTom@Shabby_fish+胜券在握 #15JmPDLtS@Shabby_fish+时间而已 #V9pM09ibz@Shabby_fish',
'锋利Ⅴ EGZPVQMY@TigerStar+雾山惟助 BAAOVADZ@TigerStar+涵伯发威 ULMELGRYX@TigerStar',
'虚空咦 aubHluOMPElA@芒萁+《宋正攘疾》@芒萁+：）00118431736385锑@芒萁',
'睡得正香，脚抽筋了 #00HNv3SH@爱+防昏睡·用兽王 #08lXHKNL@爱+存在证明的自动机械 #03dJAOGJ@爱',
'<ζο>-2ny1o5sk@ReturnVoid+<ηω>-mf5uz2u5@ReturnVoid+<ημ>-nfw5ezna@ReturnVoid',
'神谷紫苑 #EUKSOXAA@暗黑突击+吸血魔兽 #OPZDENED@暗黑突击+大西由里子 #NCPEGNID@暗黑突击',
'τ-N8zFoDrBqqyj@新纪元+⑨-MXgoCOds6Glu@新纪元+5UWSX0DGRE5pTA9@新纪元',
'1^GNC.%F@Hell+竞唆芳杰@Hell+1f67~3l}@Hell',
'滢滢子 _hKOH3C@四象柯+涂愿捄褎僰@四象柯+诺滢宵 u5k:$(_S@四象柯',
'东乡幻翎 #BCBNRCXFX@无惨+月见夜子 WUiv8MH@无惨+朝雾和梦 KIJKUMJIA@无惨',
        ];
    }  else
    {
        console.log("工具错误，请与开发者联系。错误信息: 组队人数错误");
        process.exit(0);
    }
    var sm;
    var cnt;
    var scr;
    for (let lin of lines) {
        
        //if (verbose) console.log(`${lin}`);
        let line = lin.trim();
        
        if (verbose) fs.appendFileSync(output_file_path,`${line.split("+")[0]} 1`);
        if (line.trim() === "") {
            continue;
        }
        
        if (verbose) fs.appendFileSync(output_file_path,`${line.split("+")[0]} 2`);
        if (line.endsWith("\r")) {
            line = line.slice(0, -1);
        }
        
        if (verbose) fs.appendFileSync(output_file_path,`${line.split("+")[0]} 3`);
        if (line.endsWith("\n")) {
            line = line.slice(0, -1);
        }
        
        if (verbose) fs.appendFileSync(output_file_path,`${line.split("+")[0]} 4`);
        sm = 0;
        cnt = 0;
        //if (verbose) console.log(`${line}`);
        //console.log(line);
        for (let cur of target) 
            {
            const partsLine = line.split("+").map(s => s.trim());
            const partsCur = cur.split("+").map(s => s.trim());

            const hasOverlap = partsLine.some(member => partsCur.includes(member));

            if (hasOverlap) {
                continue;
            }
            cnt += 1;
            var runs = `!test!\n\n\n${line.replace("+","\n").replace("+","\n")}\n\n${cur.replace("+","\n").replace("+","\n")}`
            const result = await md5_module.win_rate(runs, acc * 100);
            sm += result.win_count / acc;
            if (verbose) console.log(`${line} ${cur} ${result.win_count / acc}`);

        }
        scr = (sm / cnt).toFixed(3);
        if (scr >= sieve_screen) console.log(`${line}:平均胜率:${sm}/${cnt}= ${scr}%`);
        if (scr >= sieve) {
            fs.appendFileSync(output_file_path, `${scr} ${line}\n`);
        }
    }
}

main();
