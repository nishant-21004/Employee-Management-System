using DocumentFormat.OpenXml.Spreadsheet;
using Microsoft.EntityFrameworkCore;

namespace EMPManagement.Model
{
    public class EmployeeDbContext : DbContext
    {
        public EmployeeDbContext(DbContextOptions<EmployeeDbContext> options)
            : base(options)
        {
        }

        public DbSet<Employee> Employees { get; set; }

        public DbSet<Department> Departments { get; set; }
        
        public DbSet<Attendance> Attendances { get; set; }

        public DbSet<User> Users { get; set; }
        //public DbSet<Login> Logins { get; set; }
    }
}
