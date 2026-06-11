using EMPManagement.Model;
using System.Text.Json.Serialization;

public class Department
{
    public int Id { get; set; }

    public string DepartmentName { get; set; } = string.Empty;

    [JsonIgnore]
    public ICollection<Employee> Employees { get; set; }
        = new List<Employee>();
}