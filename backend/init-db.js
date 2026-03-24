db.createCollection("users");
db.createCollection("programs");
db.createCollection("productions");
db.createCollection("qualities");
db.createCollection("supplychains");
db.createCollection("aftersales");
db.createCollection("collaborations");
db.createCollection("documents");

// Create indexes for better query performance
db.users.createIndex({ email: 1 }, { unique: true });
db.programs.createIndex({ code: 1 }, { unique: true });
db.programs.createIndex({ customer: 1 });
db.programs.createIndex({ owner: 1 });

db.productions.createIndex({ workOrderId: 1 }, { unique: true });
db.productions.createIndex({ program: 1 });
db.productions.createIndex({ site: 1 });

db.qualities.createIndex({ referenceId: 1 }, { unique: true });
db.qualities.createIndex({ program: 1 });
db.qualities.createIndex({ status: 1 });

db.supplychains.createIndex({ poNumber: 1 }, { unique: true });
db.supplychains.createIndex({ program: 1 });
db.supplychains.createIndex({ status: 1 });

db.aftersales.createIndex({ ticketNumber: 1 }, { unique: true });
db.aftersales.createIndex({ program: 1 });
db.aftersales.createIndex({ status: 1 });

db.collaborations.createIndex({ program: 1 });
db.collaborations.createIndex({ "title": "text", "content": "text" });

db.documents.createIndex({ program: 1 });
db.documents.createIndex({ "name": "text" });

print("Database initialization complete!");
