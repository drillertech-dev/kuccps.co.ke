// seed sample data: programs + demo user + sample placements
const bcrypt = require('bcrypt');
const db = require('./db');

async function seed(){
  const samplePrograms = [
    {name:'Bachelor of Commerce', code:'BCOM', req:'C+ (Mean Grade C+) with Math & English'},
    {name:'Bachelor of Science - Computer Science', code:'BSC-CS', req:'C+ including Math & Physics'},
    {name:'Diploma in Community Health', code:'DCH', req:'C- with Biology'},
    {name:'Bachelor of Education (Arts)', code:'BED-ARTS', req:'C(plain)'}
  ];

  db.serialize(async ()=>{
    const stmt = db.prepare('INSERT OR IGNORE INTO programs (name,code,min_requirements) VALUES (?,?,?)');
    samplePrograms.forEach(p=>{ stmt.run(p.name,p.code,p.req); });
    stmt.finalize();

    // demo user
    const demoIndex='12345678';
    const demoYear=2023;
    const demoPassword='password123';
    const hash = await bcrypt.hash(demoPassword, 10);
    db.run('INSERT OR IGNORE INTO users (index_no,kcse_year,password_hash,name,email) VALUES (?,?,?,?,?)', [demoIndex,demoYear,hash,'Demo Student','demo@student.test']);

    // sample placement
    db.get("SELECT id FROM programs WHERE code='BSC-CS'", (err,row)=>{
      const pid = row ? row.id : 2;
      db.run('INSERT INTO placements (index_no,program_id,status,note) VALUES (?,?,?,?)', ['12345678', pid, 'Placed', 'Example placement (demo)']);
    });

    console.log('Seeding complete. Demo user: index 12345678 password password123');
    db.close();
  });
}

seed();
