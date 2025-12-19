const db = require('./config/dbConfig');

async function checkTrainersTable() {
    try {
        // 检查 trainers 表的列结构
        const [results] = await db.query("DESCRIBE trainers");
        console.log('trainers 表结构：');
        results.forEach(column => {
            console.log(`${column.Field} - ${column.Type}, Null: ${column.Null}, Key: ${column.Key}, Default: ${column.Default}, Extra: ${column.Extra}`);
        });
        
        console.log('\n数据库表结构验证完成');
    } catch (error) {
        console.error('检查表结构时出错:', error);
    }
}

checkTrainersTable();