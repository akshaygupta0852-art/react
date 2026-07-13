const employees = [
  {
    id: 101,
    name: "Alice Smith",
    email: "employee1@g.com",
    password: "123",
    taskCount: {
      active: 2,
      completed: 2,
      failed: 0
    },
    tasks: [
      {
        taskTitle: "Q3 QBR Report",
        taskDescription: "Compile the financial metrics and team performance slides for the quarterly business review.",
        date: "2026-07-15",
        taskPriority: "high",
        isActive: true,
        isCompleted: false,
        isFailed: false
      },
      {
        taskTitle: "Submit Expense Report",
        taskDescription: "Upload all travel and lodging receipts from the recent client onsite visit.",
        date: "2026-07-10",
        taskPriority: "low",
        isActive: false,
        isCompleted: true,
        isFailed: false
      },
      {
        taskTitle: "Client Strategy Call",
        taskDescription: "Prepare the slide deck and join the sync call with the primary regional accounts.",
        date: "2026-07-14",
        taskPriority: "medium",
        isActive: true,
        isCompleted: false,
        isFailed: false
      },
      {
        taskTitle: "Team Performance Sync",
        taskDescription: "Conduct one-on-one alignment syncs with junior team members to track progress.",
        date: "2026-07-09",
        taskPriority: "medium",
        isActive: false,
        isCompleted: true,
        isFailed: false
      }
    ]
  },
  {
    id: 102,
    name: "Bob Jones",
    email: "employee2@g.com",
    password: "123",
    taskCount: {
      active: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        taskTitle: "Database Migration Review",
        taskDescription: "Verify that all user records migrated successfully to the new cluster without data loss.",
        date: "2026-07-12",
        taskPriority: "must done",
        isActive: false,
        isCompleted: false,
        isFailed: true
      },
      {
        taskTitle: "Fix Query Latency",
        taskDescription: "Optimize the slow-running SQL queries currently bottlenecking the user dashboard metrics.",
        date: "2026-07-14",
        taskPriority: "high",
        isActive: true,
        isCompleted: false,
        isFailed: false
      },
      {
        taskTitle: "API Schema Polish",
        taskDescription: "Clean up deprecated payload endpoints in the core internal authentication framework.",
        date: "2026-07-11",
        taskPriority: "low",
        isActive: false,
        isCompleted: true,
        isFailed: false
      }
    ]
  },
  {
    id: 103,
    name: "Charlie Brown",
    email: "employee3@g.com",
    password: "123",
    taskCount: {
      active: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        taskTitle: "Update Client Documentation",
        taskDescription: "Revise the API integration guides based on the latest version 2.4 updates.",
        date: "2026-07-16",
        taskPriority: "medium",
        isActive: true,
        isCompleted: false,
        isFailed: false
      },
      {
        taskTitle: "Write Technical Blog Post",
        taskDescription: "Draft an insightful developer engineering post explaining our migration strategy to the cloud.",
        date: "2026-07-10",
        taskPriority: "low",
        isActive: false,
        isCompleted: true,
        isFailed: false
      },
      {
        taskTitle: "Audit Legacy Webhooks",
        taskDescription: "Check for errors across old third-party outgoing webhook endpoints and drop inactive links.",
        date: "2026-07-13",
        taskPriority: "medium",
        isActive: false,
        isCompleted: false,
        isFailed: true
      }
    ]
  },
  {
    id: 104,
    name: "Diana Prince",
    email: "employee4@g.com",
    password: "123",
    taskCount: {
      active: 3,
      completed: 2,
      failed: 0
    },
    tasks: [
      {
        taskTitle: "Security Compliance Audit",
        taskDescription: "Run the vulnerability scanner on production servers and document the findings.",
        date: "2026-07-14",
        taskPriority: "must done",
        isActive: true,
        isCompleted: false,
        isFailed: false
      },
      {
        taskTitle: "Review Penetration Test",
        taskDescription: "Examine the external security audit report and map out patches for flagged items.",
        date: "2026-07-15",
        taskPriority: "high",
        isActive: true,
        isCompleted: false,
        isFailed: false
      },
      {
        taskTitle: "Patch Firewall Policies",
        taskDescription: "Update standard access control rules to block obsolete port entries across environments.",
        date: "2026-07-08",
        taskPriority: "high",
        isActive: false,
        isCompleted: true,
        isFailed: false
      },
      {
        taskTitle: "Setup IAM Rules for Interns",
        taskDescription: "Provision highly sandboxed read-only permissions profiles for the upcoming engineering interns.",
        date: "2026-07-12",
        taskPriority: "low",
        isActive: false,
        isCompleted: true,
        isFailed: false
      },
      {
        taskTitle: "Renew SSL Certificates",
        taskDescription: "Refresh expiring production SSL configurations before the standard mid-month rollover.",
        date: "2026-07-13",
        taskPriority: "must done",
        isActive: true,
        isCompleted: false,
        isFailed: false
      }
    ]
  },
  {
    id: 105,
    name: "Ethan Hunt",
    email: "employee5@g.com",
    password: "123",
    taskCount: {
      active: 2,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        taskTitle: "Onboard New Developer",
        taskDescription: "Set up the local environment and walk through the codebase architecture with the new hire.",
        date: "2026-07-11",
        taskPriority: "medium",
        isActive: false,
        isCompleted: true,
        isFailed: false
      },
      {
        taskTitle: "Sprint Planning Setup",
        taskDescription: "Organize upcoming features and customer tickets neatly into the next design engineering sprint board.",
        date: "2026-07-14",
        taskPriority: "high",
        isActive: true,
        isCompleted: false,
        isFailed: false
      },
      {
        taskTitle: "Design Component Refactor",
        taskDescription: "Migrate outdated button and modal templates to use the global responsive atomic library components.",
        date: "2026-07-16",
        taskPriority: "medium",
        isActive: true,
        isCompleted: false,
        isFailed: false
      },
      {
        taskTitle: "Fix Mobile Layout Bugs",
        taskDescription: "Debug weird navigation item overlaps causing user friction on smaller viewport sizes.",
        date: "2026-07-12",
        taskPriority: "medium",
        isActive: false,
        isCompleted: false,
        isFailed: true
      }
    ]
  }
];
const admin = {
    id: 1,
    name: "Akshay",
    email: "admin@me.com",
    password: "123"
}

export const setLocalStorage = () => {
    localStorage.setItem('employees', JSON.stringify(employees));
    localStorage.setItem('admin', JSON.stringify(admin));
}
export const getLocalStorage = () => {
    const employees = JSON.parse(localStorage.getItem('employees'));
    const admin = JSON.parse(localStorage.getItem('admin'));
    return {employees, admin };
}