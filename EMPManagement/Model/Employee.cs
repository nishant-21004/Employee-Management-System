using DocumentFormat.OpenXml.Bibliography;
using DocumentFormat.OpenXml.Spreadsheet;
using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;

namespace EMPManagement.Model
{
    public class Employee
    {
        [Key]
            public int Id { get; set; }

            public string FirstName { get; set; }

            public string LastName { get; set; }

            public string Email { get; set; }

            public string Phone { get; set; }

            public decimal Salary { get; set; }

            public DateTime DateOfJoining { get; set; }

            public int DepartmentId { get; set; }

            public Department? Department { get; set; }
        }
    }

