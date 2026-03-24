const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import all models
const User = require('./models/User');
const Program = require('./models/Program');
const Production = require('./models/Production');
const Quality = require('./models/Quality');
const SupplyChain = require('./models/SupplyChain');
const AfterSales = require('./models/AfterSales');
const Collaboration = require('./models/Collaboration');
const Document = require('./models/Document');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/manufacturing-portal';

// Sample data
const sampleUsers = [
  {
    firstName: 'John',
    lastName: 'Smith',
    email: 'john.smith@company.com',
    company: 'Acme Manufacturing',
    password: 'Test@123456',
    role: 'admin'
  },
  {
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@company.com',
    company: 'Acme Manufacturing',
    password: 'Test@123456',
    role: 'internal'
  },
  {
    firstName: 'Mike',
    lastName: 'Davis',
    email: 'mike.davis@company.com',
    company: 'Acme Manufacturing',
    password: 'Test@123456',
    role: 'internal'
  }
];

const seedData = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Promise.all([
      User.deleteMany({}),
      Program.deleteMany({}),
      Production.deleteMany({}),
      Quality.deleteMany({}),
      SupplyChain.deleteMany({}),
      AfterSales.deleteMany({}),
      Collaboration.deleteMany({}),
      Document.deleteMany({})
    ]);
    console.log('Cleared existing data');

    // 1. Create Users
    const users = [];
    for (const userData of sampleUsers) {
      const hashedPassword = await bcrypt.hash(userData.password, 10);
      const user = await User.create({
        ...userData,
        password: hashedPassword
      });
      users.push(user);
    }
    console.log(`✓ Created ${users.length} users`);

    // 2. Create Programs
    const programs = await Program.insertMany([
      {
        name: 'Next Generation Processor',
        code: 'PROG-CPU-2026-001',
        description: 'Development of advanced CPU architecture',
        status: 'Yellow',
        customer: users[0]._id,
        owner: users[0]._id,
        budget: 2500000,
        cost: 1850000,
        priority: 'High',
        sites: ['Site-A', 'Site-B'],
        phases: {
          rd: {
            status: 'Completed',
            startDate: new Date('2026-01-01'),
            targetDate: new Date('2026-01-31'),
            completionDate: new Date('2026-01-28')
          },
          npi: {
            status: 'In Progress',
            startDate: new Date('2026-02-01'),
            targetDate: new Date('2026-04-30'),
            completionDate: null
          },
          production: {
            status: 'Not Started',
            startDate: null,
            targetDate: new Date('2026-06-30'),
            completionDate: null
          }
        },
        milestones: [
          {
            name: 'Design Review',
            date: new Date('2026-02-28'),
            status: 'Completed',
            owner: users[0]._id,
            completionDate: new Date('2026-02-25')
          },
          {
            name: 'Prototype Build',
            date: new Date('2026-04-30'),
            status: 'In Progress',
            owner: users[1]._id,
            completionDate: null
          }
        ],
        teamMembers: [users[0]._id, users[1]._id]
      },
      {
        name: 'Power Management Module',
        code: 'PROG-PM-2026-001',
        description: 'New battery management system for mobile devices',
        status: 'Yellow',
        customer: users[1]._id,
        owner: users[1]._id,
        budget: 1500000,
        cost: 900000,
        priority: 'High',
        sites: ['Site-C'],
        phases: {
          rd: {
            status: 'In Progress',
            startDate: new Date('2025-11-01'),
            targetDate: new Date('2026-02-28'),
            completionDate: null
          },
          npi: {
            status: 'Scheduled',
            startDate: new Date('2026-03-01'),
            targetDate: new Date('2026-05-31'),
            completionDate: null
          },
          production: {
            status: 'Scheduled',
            startDate: new Date('2026-06-01'),
            targetDate: new Date('2026-08-31'),
            completionDate: null
          }
        },
        milestones: [
          {
            name: 'Requirements Finalization',
            date: new Date('2026-01-31'),
            status: 'Completed',
            owner: users[1]._id,
            completionDate: new Date('2026-01-28')
          },
          {
            name: 'Circuit Design',
            date: new Date('2026-03-31'),
            status: 'In Progress',
            owner: users[1]._id,
            completionDate: null
          }
        ],
        teamMembers: [users[1]._id, users[2]._id]
      },
      {
        name: 'IoT Sensor Suite',
        code: 'PROG-IOT-2026-001',
        description: 'Smart manufacturing floor sensors',
        status: 'Green',
        customer: users[2]._id,
        owner: users[2]._id,
        budget: 800000,
        cost: 800000,
        priority: 'Medium',
        sites: ['Site-A'],
        phases: {
          rd: {
            status: 'Completed',
            startDate: new Date('2025-09-01'),
            targetDate: new Date('2025-11-30'),
            completionDate: new Date('2025-11-25')
          },
          npi: {
            status: 'Completed',
            startDate: new Date('2025-12-01'),
            targetDate: new Date('2026-02-28'),
            completionDate: new Date('2026-02-25')
          },
          production: {
            status: 'Completed',
            startDate: new Date('2026-03-01'),
            targetDate: new Date('2026-05-31'),
            completionDate: new Date('2026-05-28')
          }
        },
        milestones: [
          {
            name: 'Design Freeze',
            date: new Date('2025-12-31'),
            status: 'Completed',
            owner: users[2]._id,
            completionDate: new Date('2025-12-20')
          },
          {
            name: 'Production Release',
            date: new Date('2026-03-31'),
            status: 'Completed',
            owner: users[2]._id,
            completionDate: new Date('2026-03-28')
          }
        ],
        teamMembers: [users[0]._id, users[2]._id]
      }
    ]);
    console.log(`✓ Created ${programs.length} programs`);

    // 3. Create Production Work Orders
    const productions = await Production.insertMany([
      {
        workOrderId: 'WO-2026-001',
        program: programs[0]._id,
        site: 'Site-A',
        line: 'Assembly Line 1',
        shift: 'Shift-1',
        plannedQty: 100,
        completedQty: 65,
        wipQty: 25,
        reworkQty: 5,
        scrapQty: 2,
        yield: 96.9,
        cycleTime: 4.8,
        throughput: 12.5,
        status: 'In Progress',
        startDate: new Date('2026-02-03'),
        targetDate: new Date('2026-02-28'),
        completionDate: null,
        buildStages: [
          {
            stage: 'Assembly Station 1',
            status: 'Completed',
            progress: 100,
            bottleneck: false
          },
          {
            stage: 'Assembly Station 3',
            status: 'In Progress',
            progress: 65,
            bottleneck: true
          }
        ]
      },
      {
        workOrderId: 'WO-2026-002',
        program: programs[1]._id,
        site: 'Site-C',
        line: 'PCB Line 1',
        shift: 'Shift-2',
        plannedQty: 500,
        completedQty: 500,
        wipQty: 0,
        reworkQty: 8,
        scrapQty: 2,
        yield: 98.0,
        cycleTime: 2.4,
        throughput: 25.0,
        status: 'Completed',
        startDate: new Date('2026-02-14'),
        targetDate: new Date('2026-03-15'),
        completionDate: new Date('2026-03-12')
      },
      {
        workOrderId: 'WO-2026-003',
        program: programs[2]._id,
        site: 'Site-A',
        line: 'Packaging Line 1',
        shift: 'Shift-1',
        plannedQty: 2000,
        completedQty: 2000,
        wipQty: 0,
        reworkQty: 12,
        scrapQty: 5,
        yield: 99.15,
        cycleTime: 1.2,
        throughput: 50.0,
        status: 'Completed',
        startDate: new Date('2026-03-02'),
        targetDate: new Date('2026-03-30'),
        completionDate: new Date('2026-03-28')
      }
    ]);
    console.log(`✓ Created ${productions.length} production work orders`);

    // 4. Create Quality Issues
    const qualityIssues = await Quality.insertMany([
      {
        referenceId: 'QI-2026-0001',
        program: programs[0]._id,
        type: 'NCR',
        severity: 'Major',
        status: 'Open',
        defectDescription: 'Solder Joint Defects on CPU Package - Wave soldering machine producing cold solder joints',
        createdBy: users[0]._id,
        rootCauseAnalysis: {
          method: '5-Why Analysis',
          findings: 'Soldering temperature drift due to thermocouple calibration error',
          completionDate: new Date('2026-02-22')
        },
        containment: {
          action: 'All affected units quarantined',
          implementationDate: new Date('2026-02-20'),
          verification: 'Visual inspection confirms implementation'
        },
        correctiveActions: [
          {
            action: 'Calibrate wave soldering machine',
            owner: users[2]._id,
            targetDate: new Date('2026-02-25'),
            status: 'In Progress',
            completionDate: null
          }
        ]
      },
      {
        referenceId: 'QI-2026-0002',
        program: programs[1]._id,
        type: 'CAPA',
        severity: 'Critical',
        status: 'In Progress',
        defectDescription: 'Component Shortage - Specific capacitor model cannot be sourced',
        createdBy: users[1]._id,
        rootCauseAnalysis: {
          method: 'Supply Chain Review',
          findings: 'Supplier production issues due to component shortage in market',
          completionDate: new Date('2026-02-21')
        },
        correctiveActions: [
          {
            action: 'Find alternative capacitor supplier',
            owner: users[0]._id,
            targetDate: new Date('2026-03-05'),
            status: 'In Progress',
            completionDate: null
          },
          {
            action: 'Qualification of alternative component',
            owner: users[1]._id,
            targetDate: new Date('2026-03-20'),
            status: 'Not Started',
            completionDate: null
          }
        ]
      },
      {
        referenceId: 'QI-2026-0003',
        program: programs[2]._id,
        type: 'AOI',
        severity: 'Minor',
        status: 'Resolved',
        defectDescription: 'Sensor Calibration Drift - Temperature sensors showing calibration drift after 48 hours',
        createdBy: users[2]._id,
        rootCauseAnalysis: {
          method: 'Design Analysis',
          findings: 'Component tolerance stack-up affecting calibration accuracy',
          completionDate: new Date('2026-02-12')
        },
        correctiveActions: [
          {
            action: 'Update firmware calibration routine',
            owner: users[1]._id,
            targetDate: new Date('2026-02-15'),
            status: 'Completed',
            completionDate: new Date('2026-02-14')
          }
        ]
      }
    ]);
    console.log(`✓ Created ${qualityIssues.length} quality issues`);

    // 5. Create Supply Chain Purchase Orders
    const supplyChainOrders = await SupplyChain.insertMany([
      {
        poNumber: 'PO-2026-001',
        program: programs[0]._id,
        status: 'Completed',
        orderDate: new Date('2026-01-20'),
        expectedDelivery: new Date('2026-02-20'),
        actualDelivery: new Date('2026-02-18'),
        supplier: {
          name: 'Semiconductor Solutions Ltd',
          code: 'SUP-001',
          contact: 'John@semisol.com',
          scorecard: {
            quality: 95,
            delivery: 98,
            responsiveness: 92,
            overall: 95
          }
        },
        material: {
          name: 'CPU components',
          partNumber: 'CPU-ADV-2026',
          description: 'Advanced CPU Die and Package',
          quantity: 1000,
          unit: 'units',
          unitPrice: 450
        },
        inventory: {
          globalStock: 1000,
          allocated: 500,
          available: 500,
          minThreshold: 100,
          maxThreshold: 2000,
          location: 'Warehouse-A',
          bin: 'BIN-001'
        }
      },
      {
        poNumber: 'PO-2026-002',
        program: programs[1]._id,
        status: 'Released',
        orderDate: new Date('2026-02-01'),
        expectedDelivery: new Date('2026-03-10'),
        actualDelivery: null,
        supplier: {
          name: 'PowerTech Components Inc',
          code: 'SUP-002',
          contact: 'sales@powertech.com',
          scorecard: {
            quality: 93,
            delivery: 90,
            responsiveness: 88,
            overall: 90
          }
        },
        material: {
          name: 'Power management ICs',
          partNumber: 'PM-IC-5000',
          description: 'Integrated Power Management Circuits',
          quantity: 5000,
          unit: 'units',
          unitPrice: 25
        },
        shipment: {
          trackingNumber: 'TRACK-2026-002',
          carrier: 'DHL',
          currentStatus: 'In Transit',
          estimatedDelivery: new Date('2026-03-08')
        },
        inventory: {
          globalStock: 0,
          allocated: 5000,
          available: 0,
          minThreshold: 500,
          maxThreshold: 10000,
          location: 'Warehouse-B',
          bin: 'BIN-002'
        }
      },
      {
        poNumber: 'PO-2026-003',
        program: programs[2]._id,
        status: 'Completed',
        orderDate: new Date('2025-12-15'),
        expectedDelivery: new Date('2026-02-15'),
        actualDelivery: new Date('2026-02-14'),
        supplier: {
          name: 'Sensor Innovations',
          code: 'SUP-003',
          contact: 'procurement@sensorinno.com',
          scorecard: {
            quality: 97,
            delivery: 99,
            responsiveness: 95,
            overall: 97
          }
        },
        material: {
          name: 'IoT sensor modules',
          partNumber: 'SENSOR-IOT-10K',
          description: 'Smart IoT Sensor Module Assembly',
          quantity: 10000,
          unit: 'units',
          unitPrice: 60
        },
        inventory: {
          globalStock: 8500,
          allocated: 4000,
          available: 4500,
          minThreshold: 1000,
          maxThreshold: 15000,
          location: 'Warehouse-A',
          bin: 'BIN-003'
        },
        obsolescence: {
          status: 'Active',
          eolDate: null,
          ltbPlanned: false
        }
      }
    ]);
    console.log(`✓ Created ${supplyChainOrders.length} supply chain orders`);

    // 6. Create After-Sales Service Tickets
    const afterSalesTickets = await AfterSales.insertMany([
      {
        ticketNumber: 'SVC-2026-001',
        program: programs[0]._id,
        type: 'RMA',
        status: 'In Progress',
        customer: {
          name: 'Tech Corp Industries',
          contact: 'support@techcorp.com',
          email: 'support@techcorp.com'
        },
        product: {
          serialNumber: 'CPU-SN-00001',
          partNumber: 'CPU-ADV-2026',
          description: 'Processor unit'
        },
        rma: {
          reasonCode: 'TEMP_SENSOR_FAIL',
          trackingNumber: 'RMA-TRACK-001',
          triageStatus: 'Received',
          routingDecision: 'Repair'
        },
        createdAt: new Date('2026-02-15')
      },
      {
        ticketNumber: 'SVC-2026-002',
        program: programs[1]._id,
        type: 'Repair',
        status: 'Resolved',
        customer: {
          name: 'Manufacturing Solutions Co',
          contact: 'ops@mansol.com',
          email: 'ops@mansol.com'
        },
        product: {
          serialNumber: 'PM-SN-00002',
          partNumber: 'PM-IC-5000',
          description: 'Power management module'
        },
        repair: {
          diagnostics: 'Component overheating due to regulator failure',
          quotedCost: 250,
          approvalStatus: 'Approved',
          repairActions: 'Replaced voltage regulator IC with equivalent',
          finalTestResults: 'Passed all functional tests',
          outboundTracking: 'REPAIR-TRACK-002'
        },
        createdAt: new Date('2026-02-10'),
        resolverAt: new Date('2026-02-19')
      },
      {
        ticketNumber: 'SVC-2026-003',
        program: programs[2]._id,
        type: 'Warranty',
        status: 'In Progress',
        customer: {
          name: 'Global Tech Solutions',
          contact: 'claims@globaltech.com',
          email: 'claims@globaltech.com'
        },
        product: {
          serialNumber: 'SENSOR-SN-00003',
          partNumber: 'SENSOR-IOT-10K',
          description: 'IoT sensor module'
        },
        warranty: {
          coverageVerified: true,
          coverageDetails: 'Full warranty coverage - Device failure within warranty period',
          claimApproved: true,
          claimAmount: 450
        },
        createdAt: new Date('2026-02-20')
      },
      {
        ticketNumber: 'SVC-2026-004',
        program: programs[0]._id,
        type: 'Spare Parts',
        status: 'Open',
        customer: {
          name: 'Precision Manufacturing Ltd',
          contact: 'parts@precisionmfg.com',
          email: 'parts@precisionmfg.com'
        },
        product: {
          description: 'Replacement capacitors and resistors for batch order'
        },
        spareParts: {
          partNumber: 'SPARE-PKG-001',
          catalog: 'Industrial',
          availability: 'In Stock',
          deliveryTracking: null
        },
        createdAt: new Date('2026-02-18')
      }
    ]);
    console.log(`✓ Created ${afterSalesTickets.length} after-sales tickets`);

    // 7. Create Collaboration Threads
    const threads = await Collaboration.insertMany([
      {
        program: programs[0]._id,
        type: 'Thread',
        title: 'CPU Architecture Discussion - Design Trade-offs',
        content: 'Discussion on power vs performance trade-offs for next-gen CPU',
        author: users[0]._id,
        messages: [
          {
            author: users[0]._id,
            content: 'We should consider a hybrid approach for power efficiency',
            createdAt: new Date('2026-02-01T09:00:00'),
            updatedAt: new Date('2026-02-01T09:00:00')
          },
          {
            author: users[1]._id,
            content: 'Agreed. This would also help with cooling solutions. I can prepare a proposal.',
            createdAt: new Date('2026-02-01T10:30:00'),
            updatedAt: new Date('2026-02-01T10:30:00')
          },
          {
            author: users[2]._id,
            content: 'Let me run some simulations on that. Will have results by Friday.',
            createdAt: new Date('2026-02-01T11:15:00'),
            updatedAt: new Date('2026-02-01T11:15:00')
          }
        ],
        viewers: [users[0]._id, users[1]._id, users[2]._id],
        archived: false
      },
      {
        program: programs[1]._id,
        type: 'Thread',
        title: 'QC Process Improvements Q1 2026',
        content: 'Ideas for improving quality control processes',
        author: users[1]._id,
        messages: [
          {
            author: users[1]._id,
            content: 'Team, let\'s discuss our QC bottlenecks. I\'ve identified 3 areas for improvement.',
            createdAt: new Date('2026-02-05T08:00:00'),
            updatedAt: new Date('2026-02-05T08:00:00')
          },
          {
            author: users[2]._id,
            content: 'What are the priority areas? We have limited resources this quarter.',
            createdAt: new Date('2026-02-05T09:45:00'),
            updatedAt: new Date('2026-02-05T09:45:00')
          }
        ],
        viewers: [users[0]._id, users[1]._id, users[2]._id],
        archived: false
      },
      {
        program: programs[2]._id,
        type: 'Thread',
        title: 'Supplier Quality Issues',
        content: 'Discussion on reliability issues with component suppliers',
        author: users[2]._id,
        messages: [
          {
            author: users[2]._id,
            content: 'We\'ve had 3 shipments with quality issues this month. Need to escalate with supplier X.',
            createdAt: new Date('2026-02-08T07:30:00'),
            updatedAt: new Date('2026-02-08T07:30:00')
          }
        ],
        viewers: [users[0]._id, users[1]._id, users[2]._id],
        archived: false
      }
    ]);
    console.log(`✓ Created ${threads.length} collaboration threads`);

    // 8. Create Documents with Versioning
    const documents = await Document.insertMany([
      {
        name: 'CPU Specification Document',
        type: 'Specification',
        program: programs[0]._id,
        fileUrl: '/documents/cpu-spec-v2.0.pdf',
        fileSize: 2500000,
        mimeType: 'application/pdf',
        version: 2,
        owner: users[0]._id,
        approvalStatus: 'Approved',
        approverComments: 'Document approved for production use',
        revisionHistory: [
          {
            version: 1,
            fileUrl: '/documents/cpu-spec-v1.0.pdf',
            uploadedBy: users[0]._id,
            uploadedAt: new Date('2026-01-10'),
            changeNotes: 'Initial creation'
          },
          {
            version: 2,
            fileUrl: '/documents/cpu-spec-v2.0.pdf',
            uploadedBy: users[1]._id,
            uploadedAt: new Date('2026-01-15'),
            changeNotes: 'Added thermal specifications'
          }
        ],
        viewersList: [users[0]._id, users[1]._id, users[2]._id],
        metadata: {
          author: 'John Smith',
          createdDate: new Date('2026-01-10'),
          department: 'Engineering',
          category: 'Technical',
          keywords: ['CPU', 'Specification', 'Architecture']
        }
      },
      {
        name: 'Quality Control Procedure Manual',
        type: 'Specification',
        program: programs[1]._id,
        fileUrl: '/documents/qc-procedures-v3.1.pdf',
        fileSize: 3200000,
        mimeType: 'application/pdf',
        version: 3.1,
        owner: users[1]._id,
        approvalStatus: 'Approved',
        approverComments: 'Approved with minor corrections',
        revisionHistory: [
          {
            version: 1,
            fileUrl: '/documents/qc-procedures-v1.0.pdf',
            uploadedBy: users[1]._id,
            uploadedAt: new Date('2025-12-01'),
            changeNotes: 'Initial version'
          },
          {
            version: 2,
            fileUrl: '/documents/qc-procedures-v2.0.pdf',
            uploadedBy: users[2]._id,
            uploadedAt: new Date('2025-12-20'),
            changeNotes: 'Updated inspection points'
          },
          {
            version: 3,
            fileUrl: '/documents/qc-procedures-v3.0.pdf',
            uploadedBy: users[1]._id,
            uploadedAt: new Date('2026-01-15'),
            changeNotes: 'Added new test procedures'
          },
          {
            version: 3.1,
            fileUrl: '/documents/qc-procedures-v3.1.pdf',
            uploadedBy: users[0]._id,
            uploadedAt: new Date('2026-02-01'),
            changeNotes: 'Minor corrections and clarifications'
          }
        ],
        viewersList: [users[0]._id, users[1]._id, users[2]._id],
        metadata: {
          author: 'Sarah Johnson',
          createdDate: new Date('2025-12-01'),
          department: 'Quality Assurance',
          category: 'Procedure',
          keywords: ['QC', 'Procedure', 'Inspection', 'Testing']
        }
      },
      {
        name: 'Manufacturing Process Flow',
        type: 'Drawing',
        program: programs[2]._id,
        fileUrl: '/documents/process-flow-2026.vsdx',
        fileSize: 1500000,
        mimeType: 'application/vnd.visio',
        version: 1,
        owner: users[2]._id,
        approvalStatus: 'Pending',
        approverComments: 'Awaiting review',
        revisionHistory: [
          {
            version: 1,
            fileUrl: '/documents/process-flow-2026.vsdx',
            uploadedBy: users[2]._id,
            uploadedAt: new Date('2026-01-25'),
            changeNotes: 'Initial process flow'
          }
        ],
        viewersList: [users[0]._id, users[1]._id, users[2]._id],
        metadata: {
          author: 'Mike Davis',
          createdDate: new Date('2026-01-25'),
          department: 'Manufacturing',
          category: 'Process',
          keywords: ['Process', 'Flow', 'Manufacturing', 'Assembly']
        }
      }
    ]);
    console.log(`✓ Created ${documents.length} documents`);

    console.log('\n✅ Database seeding completed successfully!');
    console.log('\n📊 Summary:');
    console.log(`- Users: ${users.length}`);
    console.log(`- Programs: ${programs.length}`);
    console.log(`- Production Work Orders: ${productions.length}`);
    console.log(`- Quality Issues: ${qualityIssues.length}`);
    console.log(`- Supply Chain Orders: ${supplyChainOrders.length}`);
    console.log(`- After-Sales Tickets: ${afterSalesTickets.length}`);
    console.log(`- Collaboration Threads: ${threads.length}`);
    console.log(`- Documents: ${documents.length}`);

    console.log('\n🔑 Test Credentials:');
    sampleUsers.forEach((user, index) => {
      console.log(`User ${index + 1}: ${user.email} / ${user.password}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
