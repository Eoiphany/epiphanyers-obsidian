module.exports = refreshhomepage
const fs = require("fs");
const path = require("path");
let quickAddApi;
const STATS_NOTE_PATH = "Conf/Lib/笔记动态分布.md";

function isTrackedNote(file) {
    return file && file.extension === "md" && !file.path.startsWith("Conf/");
}

function getFileBirthtimeMs(file) {
    const basePath = app.vault.adapter.getBasePath?.();
    if (!basePath) {
        return file.stat.ctime;
    }

    try {
        const absolutePath = path.join(basePath, file.path);
        const stat = fs.statSync(absolutePath);
        return stat.birthtimeMs > 0 ? stat.birthtimeMs : stat.ctimeMs;
    } catch (error) {
        console.warn(`Failed to read birthtime for ${file.path}`, error);
        return file.stat.ctime;
    }
}

function getInclusiveDaysSince(timestampMs) {
    const today = moment().startOf("day");
    const firstDay = moment(timestampMs).startOf("day");
    return today.diff(firstDay, "days") + 1;
}

async function updateStatsNote() {
    const statsNote = app.vault.getAbstractFileByPath(STATS_NOTE_PATH);
    const markdownFiles = app.vault.getMarkdownFiles().filter(isTrackedNote);

    if (!statsNote || markdownFiles.length === 0) {
        return;
    }

    const oldestFile = markdownFiles.reduce((earliest, current) => {
        const currentBirthtime = getFileBirthtimeMs(current);
        if (!earliest) {
            return { file: current, birthtimeMs: currentBirthtime };
        }
        return currentBirthtime < earliest.birthtimeMs
            ? { file: current, birthtimeMs: currentBirthtime }
            : earliest;
    }, null);

    await app.fileManager.processFrontMatter(statsNote, (frontmatter) => {
        frontmatter.title = "笔记动态分布";
        frontmatter.aliases = ["echarts-笔记动态显示-分布"];
        frontmatter.obsidian_days = getInclusiveDaysSince(oldestFile.birthtimeMs);
        frontmatter.note_count = markdownFiles.length;
        frontmatter.first_note_date = moment(oldestFile.birthtimeMs).format("YYYY-MM-DD");
        frontmatter.last_refresh = moment().format("YYYY-MM-DD HH:mm");
    });
}

async function refreshhomepage (params) {
    ({quickAddApi} = params) 
//查看文件是否存在
 app.vault.adapter.exists(".obsidian/.diary-stats").then(async (exists) => {
            if (!exists) {
                app.vault.adapter.write(".obsidian/.diary-stats", "{}");
				return;
            }else
			{
			let history = Object.assign(JSON.parse(await app.vault.adapter.read(".obsidian/.diary-stats")));
//查看当天信息
			let today = moment().format("YYYY-MM-DD");
			delete history[today];
			await app.vault.adapter.write(".obsidian/.diary-stats", JSON.stringify(history));
			let read = Object.assign(JSON.parse(await app.vault.adapter.read(".obsidian/.diary-stats")));
			if (!read.hasOwnProperty(moment().format("YYYY-MM-DD")))
			{
				await updateStatsNote();
				return;
			}
			
			}

});

await updateStatsNote();


}
